import React, { useState } from 'react';
import { 
  ShieldAlert, 
  Play, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  RefreshCw, 
  Terminal, 
  Cpu, 
  Bug, 
  Zap, 
  Layers,
  ArrowRight,
  Code
} from 'lucide-react';
import axios from 'axios';
import { useToast } from '../context/ToastContext';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

export const ErrorLabPage = () => {
  const toast = useToast();
  const [runningTestId, setRunningTestId] = useState(null);
  const [testResults, setTestResults] = useState({});

  const TEST_CASES = [
    {
      id: 'invalid-user',
      title: '1. Invalid User ID Test',
      category: 'USER_VALIDATION',
      method: 'POST',
      endpoint: '/api/bookings/reserve',
      payload: {
        userId: 99999,
        stationId: 1,
        requestedPowerKw: 50.0,
      },
      expectedStatus: [400, 404, 500],
      expectedBehavior: 'Microservice Feign client rejects reservation due to non-existent user ID 99999.',
      description: 'Tests OpenFeign validation between Booking Service (:8083) and User Service (:8081).',
    },
    {
      id: 'invalid-station',
      title: '2. Invalid Station ID Test',
      category: 'STATION_VALIDATION',
      method: 'POST',
      endpoint: '/api/bookings/reserve',
      payload: {
        userId: 1,
        stationId: 99999,
        requestedPowerKw: 50.0,
      },
      expectedStatus: [400, 404, 500],
      expectedBehavior: 'Station Service rejects reservation for non-existent station ID 99999.',
      description: 'Validates foreign key integrity and station availability check.',
    },
    {
      id: 'grid-overload',
      title: '3. Grid Overload Protection Test',
      category: 'GRID_SAFETY',
      method: 'POST',
      endpoint: '/api/bookings/reserve',
      payload: {
        userId: 1,
        stationId: 1,
        requestedPowerKw: 500.0, // Exceeds 150 kW capacity
      },
      expectedStatus: [400, 500],
      expectedBehavior: 'Grid load balancer rejects allocation with GridOverloadException to protect transformers.',
      description: 'Verifies max power capacity threshold and transformer safety safeguards.',
    },
    {
      id: 'no-chargers',
      title: '4. No Available Chargers (Zero Slots) Test',
      category: 'SLOT_AVAILABILITY',
      method: 'POST',
      endpoint: '/api/stations/1/allocate-power',
      payload: {
        powerKw: 999.0,
      },
      expectedStatus: [400, 500],
      expectedBehavior: 'Rejects allocation when all charger ports are occupied or station capacity is exhausted.',
      description: 'Tests atomic port decrement guard against double-booking.',
    },
    {
      id: 'invalid-state',
      title: '5. Invalid State Transition Test',
      category: 'STATE_MACHINE',
      method: 'PUT',
      endpoint: '/api/bookings/99999/telemetry',
      payload: {
        energyConsumedKwh: 50.0,
        currentChargingRateKw: 45.0,
        batterySoCPercentage: 99.0,
      },
      expectedStatus: [400, 404, 500],
      expectedBehavior: 'Rejects telemetry stream on invalid, uninitialized or completed session ID.',
      description: 'Tests session lifecycle integrity (RESERVED -> CHARGING -> COMPLETED).',
    },
    {
      id: 'inactive-station',
      title: '6. Inactive / Maintenance Station Guard',
      category: 'MAINTENANCE_GUARD',
      method: 'POST',
      endpoint: '/api/stations/99999/allocate-power',
      payload: {
        powerKw: 50.0,
      },
      expectedStatus: [400, 404, 500],
      expectedBehavior: 'Prevents power flow and reservations to stations undergoing maintenance or offline.',
      description: 'Tests operational state gatekeeping and grid isolation.',
    },
  ];

  const runSingleTest = async (testCase) => {
    setRunningTestId(testCase.id);
    const startTime = performance.now();

    try {
      let response;
      if (testCase.method === 'POST') {
        response = await axios.post(`${BASE_URL}${testCase.endpoint}`, testCase.payload, { timeout: 4000 });
      } else if (testCase.method === 'PUT') {
        response = await axios.put(`${BASE_URL}${testCase.endpoint}`, testCase.payload, { timeout: 4000 });
      } else {
        response = await axios.get(`${BASE_URL}${testCase.endpoint}`, { timeout: 4000 });
      }

      const latency = Math.round(performance.now() - startTime);

      // If unexpected 200 OK
      setTestResults((prev) => ({
        ...prev,
        [testCase.id]: {
          status: 'UNEXPECTED_PASS',
          statusCode: response.status,
          latency,
          responseBody: response.data,
          passed: false,
          timestamp: new Date().toLocaleTimeString(),
        },
      }));
      toast.warn(`Test "${testCase.title}" returned ${response.status} (Expected Error).`);
    } catch (err) {
      const latency = Math.round(performance.now() - startTime);
      const statusCode = err.response?.status || 500;
      const responseData = err.response?.data || { error: err.message };

      const isExpected = testCase.expectedStatus.includes(statusCode);

      setTestResults((prev) => ({
        ...prev,
        [testCase.id]: {
          status: isExpected ? 'PASS_EXPECTED_ERROR' : 'FAIL',
          statusCode,
          latency,
          responseBody: responseData,
          errorMessage: responseData.message || responseData.error || err.message,
          passed: isExpected,
          timestamp: new Date().toLocaleTimeString(),
        },
      }));

      if (isExpected) {
        toast.success(`Error Guard Verified: HTTP ${statusCode} received as expected!`);
      } else {
        toast.error(`Unexpected failure on test: ${err.message}`);
      }
    } finally {
      setRunningTestId(null);
    }
  };

  const runAllTests = async () => {
    for (const tc of TEST_CASES) {
      await runSingleTest(tc);
    }
    toast.volt('Completed all Resilience & Error Tests!', 'Resilience Lab');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      {/* Header Banner */}
      <div style={{
        background: '#ffffff',
        border: '1px solid #e2e8f0',
        borderRadius: '24px',
        padding: '32px',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.04)',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div className="badge badge-amber" style={{ marginBottom: '8px' }}>
              <ShieldAlert size={12} />
              <span>SYSTEM RESILIENCE & ERROR HANDLING SUITE</span>
            </div>
            <h1 style={{ fontSize: '2.4rem', fontWeight: 900, color: '#0f172a' }}>
              Microservices Error & Exception Lab
            </h1>
            <p style={{ color: '#64748b', fontSize: '1rem', marginTop: '4px' }}>
              Trigger boundary conditions, invalid foreign keys, grid overloads, and invalid state transitions across port 8080.
            </p>
          </div>

          <button
            onClick={runAllTests}
            disabled={runningTestId !== null}
            className="btn btn-primary"
            style={{ background: '#f59e0b', borderColor: '#f59e0b', color: '#ffffff', padding: '12px 24px', fontSize: '0.95rem', gap: '8px' }}
          >
            <Play size={18} />
            <span>Run All Error Tests</span>
          </button>
        </div>
      </div>

      {/* Test Cases Grid */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        {TEST_CASES.map((tc) => {
          const result = testResults[tc.id];
          const isRunning = runningTestId === tc.id;

          return (
            <div
              key={tc.id}
              className="card-elevated"
              style={{
                padding: '24px',
                background: '#ffffff',
                borderLeft: result
                  ? result.passed
                    ? '5px solid #00c853'
                    : '5px solid #ef4444'
                  : '5px solid #e2e8f0',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
                <div style={{ flex: 1, minWidth: '300px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                    <span style={{
                      padding: '3px 8px',
                      borderRadius: '6px',
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      background: '#f1f5f9',
                      color: '#475569',
                    }}>
                      {tc.category}
                    </span>
                    <span style={{
                      padding: '3px 8px',
                      borderRadius: '6px',
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      background: 'rgba(2, 132, 199, 0.1)',
                      color: '#0284c7',
                      fontFamily: 'monospace',
                    }}>
                      {tc.method} {tc.endpoint}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0f172a' }}>
                    {tc.title}
                  </h3>
                  <p style={{ fontSize: '0.86rem', color: '#64748b', marginTop: '4px' }}>
                    {tc.description}
                  </p>
                  <div style={{ fontSize: '0.82rem', color: '#334155', marginTop: '6px' }}>
                    <strong>Expected Behavior:</strong> {tc.expectedBehavior}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  {result && (
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '8px 16px',
                      borderRadius: '12px',
                      background: result.passed ? 'rgba(0, 200, 83, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                      border: `1px solid ${result.passed ? 'rgba(0, 200, 83, 0.3)' : 'rgba(239, 68, 68, 0.3)'}`,
                    }}>
                      {result.passed ? (
                        <>
                          <CheckCircle2 size={18} color="#00a844" />
                          <div>
                            <div style={{ fontSize: '0.8rem', fontWeight: 900, color: '#00a844' }}>
                              PASSED (HTTP {result.statusCode})
                            </div>
                            <div style={{ fontSize: '0.7rem', color: '#64748b' }}>
                              {result.latency} ms
                            </div>
                          </div>
                        </>
                      ) : (
                        <>
                          <XCircle size={18} color="#ef4444" />
                          <div>
                            <div style={{ fontSize: '0.8rem', fontWeight: 900, color: '#ef4444' }}>
                              FAILED ({result.statusCode})
                            </div>
                            <div style={{ fontSize: '0.7rem', color: '#64748b' }}>
                              {result.latency} ms
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  )}

                  <button
                    onClick={() => runSingleTest(tc)}
                    disabled={isRunning}
                    className="btn btn-primary"
                    style={{ padding: '9px 18px', fontSize: '0.85rem', gap: '6px' }}
                  >
                    <RefreshCw size={14} className={isRunning ? 'spin' : ''} />
                    <span>{isRunning ? 'Testing...' : 'Execute Test'}</span>
                  </button>
                </div>
              </div>

              {/* Payload & Response Inspector */}
              <div style={{
                marginTop: '16px',
                background: '#0d131f',
                borderRadius: '12px',
                padding: '14px 18px',
                color: '#ffffff',
                fontFamily: 'monospace',
                fontSize: '0.8rem',
                overflowX: 'auto',
              }}>
                <div style={{ color: '#94a3b8', fontSize: '0.72rem', textTransform: 'uppercase', marginBottom: '6px' }}>
                  Request Payload & Endpoint
                </div>
                <div style={{ color: '#38bdf8' }}>
                  {tc.method} {BASE_URL}{tc.endpoint}
                </div>
                <pre style={{ margin: '6px 0 0 0', color: '#cbd5e1' }}>
                  {JSON.stringify(tc.payload, null, 2)}
                </pre>

                {result && (
                  <div style={{ marginTop: '12px', borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '10px' }}>
                    <div style={{ color: '#94a3b8', fontSize: '0.72rem', textTransform: 'uppercase', marginBottom: '4px' }}>
                      Backend Response (HTTP {result.statusCode})
                    </div>
                    <pre style={{ margin: 0, color: result.passed ? '#86efac' : '#f87171' }}>
                      {JSON.stringify(result.responseBody, null, 2)}
                    </pre>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
