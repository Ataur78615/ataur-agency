"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { AutomationSceneId } from "@/lib/automation3dData";

interface FlowStreamProps {
  points: [number, number, number][];
  tubeColor?: string;
  packetColor?: string;
  speed?: number;
  packetCount?: number;
}

function FlowStream({
  points,
  tubeColor = "#93c5fd",
  packetColor = "#2563eb",
  speed = 0.45,
  packetCount = 2,
}: FlowStreamProps) {
  const packetsRef = useRef<Array<THREE.Mesh | null>>([]);

  const { curve, geometry } = useMemo(() => {
    const vectors = points.map((p) => new THREE.Vector3(p[0], p[1], p[2]));
    const c = new THREE.CatmullRomCurve3(vectors);
    const g = new THREE.TubeGeometry(c, 28, 0.025, 8, false);
    return { curve: c, geometry: g };
  }, [points]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame(({ clock }) => {
    const elapsed = clock.getElapsedTime();
    for (let i = 0; i < packetCount; i++) {
      const mesh = packetsRef.current[i];
      if (!mesh) continue;
      const t = (elapsed * speed + i / packetCount) % 1;
      const pos = curve.getPointAt(t);
      mesh.position.copy(pos);
      const pulse = 0.85 + Math.sin(elapsed * 5 + i) * 0.25;
      mesh.scale.setScalar(pulse);
    }
  });

  return (
    <group>
      <mesh geometry={geometry}>
        <meshStandardMaterial
          color={tubeColor}
          transparent
          opacity={0.45}
          roughness={0.3}
          metalness={0.1}
        />
      </mesh>
      {Array.from({ length: packetCount }).map((_, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            packetsRef.current[idx] = el;
          }}
        >
          <sphereGeometry args={[0.085, 16, 16]} />
          <meshStandardMaterial
            color={packetColor}
            emissive={packetColor}
            emissiveIntensity={0.85}
            roughness={0.2}
          />
        </mesh>
      ))}
    </group>
  );
}

/* 1. AI WhatsApp Automation */
function WhatsAppAutomationScene() {
  const phoneRef = useRef<THREE.Group>(null);
  const bubbleRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (phoneRef.current) {
      phoneRef.current.rotation.y = Math.sin(t * 0.7) * 0.16 - 0.15;
    }
    if (bubbleRef.current) {
      bubbleRef.current.position.y = 0.55 + Math.sin(t * 2.2) * 0.08;
    }
  });

  return (
    <group>
      {/* Floating Smartphone */}
      <group ref={phoneRef} position={[-1.45, 0, 0.1]}>
        <RoundedBox args={[0.92, 1.65, 0.12]} radius={0.08} smoothness={4}>
          <meshStandardMaterial color="#0f172a" roughness={0.3} metalness={0.6} />
        </RoundedBox>
        <RoundedBox args={[0.8, 1.48, 0.03]} radius={0.04} position={[0, 0, 0.06]}>
          <meshStandardMaterial color="#eff6ff" roughness={0.2} />
        </RoundedBox>
        {/* Chat lines inside screen */}
        <RoundedBox args={[0.52, 0.18, 0.04]} radius={0.04} position={[-0.08, 0.35, 0.08]}>
          <meshStandardMaterial color="#22c55e" emissive="#16a34a" emissiveIntensity={0.3} />
        </RoundedBox>
        <RoundedBox args={[0.56, 0.18, 0.04]} radius={0.04} position={[0.06, 0.05, 0.08]}>
          <meshStandardMaterial color="#2563eb" />
        </RoundedBox>
        <RoundedBox args={[0.48, 0.18, 0.04]} radius={0.04} position={[-0.1, -0.25, 0.08]}>
          <meshStandardMaterial color="#22c55e" />
        </RoundedBox>
        {/* Floating notification sphere */}
        <mesh ref={bubbleRef} position={[0.42, 0.55, 0.18]}>
          <sphereGeometry args={[0.14, 20, 20]} />
          <meshStandardMaterial color="#22c55e" emissive="#22c55e" emissiveIntensity={0.65} />
        </mesh>
      </group>

      {/* Calendar Booking Node (Top Right) */}
      <Float speed={1.8} rotationIntensity={0.18} floatIntensity={0.25}>
        <group position={[1.4, 0.62, 0]}>
          <RoundedBox args={[0.95, 0.78, 0.14]} radius={0.06}>
            <meshStandardMaterial color="#ffffff" roughness={0.25} />
          </RoundedBox>
          <RoundedBox args={[0.95, 0.22, 0.15]} radius={0.04} position={[0, 0.28, 0.01]}>
            <meshStandardMaterial color="#2563eb" />
          </RoundedBox>
          {[-0.24, 0, 0.24].map((x, idx) => (
            <RoundedBox
              key={x}
              args={[0.16, 0.16, 0.05]}
              radius={0.03}
              position={[x, -0.08, 0.07]}
            >
              <meshStandardMaterial color={idx === 1 ? "#10b981" : "#cbd5e1"} />
            </RoundedBox>
          ))}
        </group>
      </Float>

      {/* CRM Database Node (Bottom Right) */}
      <Float speed={1.5} rotationIntensity={0.15} floatIntensity={0.2}>
        <group position={[1.4, -0.62, 0]}>
          {[-0.22, 0, 0.22].map((y, idx) => (
            <group key={y} position={[0, y, 0]}>
              <mesh>
                <cylinderGeometry args={[0.46, 0.46, 0.16, 24]} />
                <meshStandardMaterial
                  color={idx === 2 ? "#2563eb" : "#1e293b"}
                  metalness={0.4}
                  roughness={0.3}
                />
              </mesh>
            </group>
          ))}
        </group>
      </Float>

      <FlowStream
        points={[
          [-0.95, 0.2, 0.1],
          [0.15, 0.65, 0.35],
          [0.95, 0.62, 0.05],
        ]}
        packetColor="#22c55e"
        speed={0.5}
      />
      <FlowStream
        points={[
          [-0.95, -0.1, 0.1],
          [0.2, -0.45, 0.35],
          [0.95, -0.62, 0.05],
        ]}
        packetColor="#2563eb"
        speed={0.42}
      />
    </group>
  );
}

/* 2. n8n Workflow Automation */
function N8nWorkflowScene() {
  const aiCoreRef = useRef<THREE.Mesh>(null);
  const switchRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (aiCoreRef.current) {
      aiCoreRef.current.rotation.y = t * 0.9;
      aiCoreRef.current.rotation.x = Math.sin(t * 0.6) * 0.25;
    }
    if (switchRef.current) {
      switchRef.current.rotation.z = Math.sin(t * 1.4) * 0.35;
    }
  });

  return (
    <group>
      {/* Webhook Node */}
      <group position={[-1.8, 0.05, 0]}>
        <RoundedBox args={[0.62, 0.62, 0.22]} radius={0.08}>
          <meshStandardMaterial color="#f97316" emissive="#ea580c" emissiveIntensity={0.25} />
        </RoundedBox>
      </group>

      {/* AI Agent Node */}
      <group position={[-0.55, 0.2, 0.1]}>
        <mesh ref={aiCoreRef}>
          <icosahedronGeometry args={[0.38, 0]} />
          <meshStandardMaterial color="#2563eb" emissive="#2563eb" emissiveIntensity={0.4} metalness={0.3} roughness={0.2} />
        </mesh>
        <mesh rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[0.52, 0.03, 12, 36]} />
          <meshStandardMaterial color="#38bdf8" />
        </mesh>
      </group>

      {/* Switch Node */}
      <group position={[0.7, 0.0, 0]}>
        <mesh ref={switchRef} rotation={[0, 0, Math.PI / 4]}>
          <boxGeometry args={[0.48, 0.48, 0.24]} />
          <meshStandardMaterial color="#0ea5e9" metalness={0.4} roughness={0.25} />
        </mesh>
      </group>

      {/* Outputs: CRM, Email, Sheet */}
      <RoundedBox args={[0.52, 0.36, 0.2]} radius={0.06} position={[1.85, 0.72, 0]}>
        <meshStandardMaterial color="#10b981" />
      </RoundedBox>
      <RoundedBox args={[0.52, 0.36, 0.2]} radius={0.06} position={[1.85, 0.0, 0]}>
        <meshStandardMaterial color="#2563eb" />
      </RoundedBox>
      <RoundedBox args={[0.52, 0.36, 0.2]} radius={0.06} position={[1.85, -0.72, 0]}>
        <meshStandardMaterial color="#6366f1" />
      </RoundedBox>

      <FlowStream
        points={[
          [-1.48, 0.05, 0],
          [-1.02, 0.28, 0.2],
          [-0.55, 0.2, 0.1],
          [0.08, -0.1, 0.22],
          [0.7, 0, 0],
          [1.28, 0.42, 0.15],
          [1.58, 0.72, 0],
        ]}
        packetColor="#38bdf8"
        speed={0.42}
        packetCount={2}
      />
      <FlowStream
        points={[
          [0.7, 0, 0],
          [1.25, 0.02, 0.18],
          [1.58, 0, 0],
        ]}
        packetColor="#2563eb"
        speed={0.55}
        packetCount={1}
      />
      <FlowStream
        points={[
          [0.7, 0, 0],
          [1.28, -0.45, 0.15],
          [1.58, -0.72, 0],
        ]}
        packetColor="#10b981"
        speed={0.48}
        packetCount={1}
      />
    </group>
  );
}

/* 3. AI Customer Support & Lead Follow-ups */
function AiSupportScene() {
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (ring1Ref.current) ring1Ref.current.rotation.y = t * 0.8;
    if (ring2Ref.current) ring2Ref.current.rotation.x = t * 0.65;
  });

  return (
    <group>
      {/* Incoming Enquiry Envelopes */}
      <Float speed={2.1} floatIntensity={0.25}>
        <RoundedBox args={[0.56, 0.38, 0.08]} radius={0.04} position={[-1.65, 0.32, 0]}>
          <meshStandardMaterial color="#64748b" />
        </RoundedBox>
        <RoundedBox args={[0.56, 0.38, 0.08]} radius={0.04} position={[-1.55, -0.34, 0.15]}>
          <meshStandardMaterial color="#94a3b8" />
        </RoundedBox>
      </Float>

      {/* Central 24/7 Orbiting AI Core */}
      <group position={[0, 0, 0]}>
        <mesh>
          <sphereGeometry args={[0.42, 24, 24]} />
          <meshStandardMaterial color="#2563eb" emissive="#1d4ed8" emissiveIntensity={0.55} roughness={0.18} />
        </mesh>
        <mesh ref={ring1Ref} rotation={[0.4, 0, 0]}>
          <torusGeometry args={[0.68, 0.032, 12, 40]} />
          <meshStandardMaterial color="#38bdf8" />
        </mesh>
        <mesh ref={ring2Ref} rotation={[1.2, 0.4, 0]}>
          <torusGeometry args={[0.82, 0.025, 12, 40]} />
          <meshStandardMaterial color="#93c5fd" />
        </mesh>
      </group>

      {/* Qualified (Green) & Booked (Blue) Trays */}
      <group position={[1.55, 0.56, 0]}>
        <RoundedBox args={[0.76, 0.22, 0.54]} radius={0.05}>
          <meshStandardMaterial color="#10b981" />
        </RoundedBox>
        <RoundedBox args={[0.45, 0.24, 0.3]} radius={0.04} position={[0, 0.18, 0]}>
          <meshStandardMaterial color="#d1fae5" />
        </RoundedBox>
      </group>

      <group position={[1.55, -0.56, 0]}>
        <RoundedBox args={[0.76, 0.22, 0.54]} radius={0.05}>
          <meshStandardMaterial color="#2563eb" />
        </RoundedBox>
        <RoundedBox args={[0.45, 0.24, 0.3]} radius={0.04} position={[0, 0.18, 0]}>
          <meshStandardMaterial color="#dbeafe" />
        </RoundedBox>
      </group>

      <FlowStream
        points={[
          [-1.32, 0.2, 0.05],
          [-0.55, 0.15, 0.22],
          [0, 0, 0],
        ]}
        packetColor="#94a3b8"
        speed={0.5}
      />
      <FlowStream
        points={[
          [0, 0, 0],
          [0.72, 0.48, 0.25],
          [1.22, 0.58, 0],
        ]}
        packetColor="#10b981"
        speed={0.48}
      />
      <FlowStream
        points={[
          [0, 0, 0],
          [0.72, -0.48, 0.25],
          [1.22, -0.58, 0],
        ]}
        packetColor="#2563eb"
        speed={0.42}
      />
    </group>
  );
}

/* 4. Business Process Automation */
function ProcessAutomationScene() {
  const beamRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (beamRef.current) {
      beamRef.current.scale.y = 0.9 + Math.sin(t * 3) * 0.18;
    }
  });

  return (
    <group>
      {/* Invoice Stack */}
      <Float speed={1.5} floatIntensity={0.18}>
        <group position={[-1.45, 0.45, 0.1]}>
          <RoundedBox args={[0.78, 0.96, 0.08]} radius={0.05}>
            <meshStandardMaterial color="#ffffff" roughness={0.2} />
          </RoundedBox>
          <RoundedBox args={[0.52, 0.12, 0.09]} radius={0.02} position={[0, 0.26, 0.02]}>
            <meshStandardMaterial color="#2563eb" />
          </RoundedBox>
          <RoundedBox args={[0.52, 0.08, 0.09]} radius={0.02} position={[0, 0.02, 0.02]}>
            <meshStandardMaterial color="#94a3b8" />
          </RoundedBox>
        </group>
      </Float>

      {/* Spreadsheet Grid */}
      <Float speed={1.8} floatIntensity={0.2}>
        <group position={[-1.35, -0.62, -0.05]}>
          <RoundedBox args={[0.82, 0.62, 0.08]} radius={0.05}>
            <meshStandardMaterial color="#ecfdf5" />
          </RoundedBox>
          <RoundedBox args={[0.66, 0.12, 0.09]} radius={0.02} position={[0, 0.14, 0.02]}>
            <meshStandardMaterial color="#10b981" />
          </RoundedBox>
          <RoundedBox args={[0.66, 0.12, 0.09]} radius={0.02} position={[0, -0.1, 0.02]}>
            <meshStandardMaterial color="#34d399" />
          </RoundedBox>
        </group>
      </Float>

      {/* Central Sync Beam */}
      <mesh ref={beamRef} position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.06, 0.06, 1.5, 16]} />
        <meshStandardMaterial color="#38bdf8" emissive="#2563eb" emissiveIntensity={0.55} />
      </mesh>

      {/* Unified Database Cylinders */}
      <group position={[1.45, 0, 0]}>
        {[-0.45, 0, 0.45].map((y, idx) => (
          <mesh key={y} position={[0, y, 0]}>
            <cylinderGeometry args={[0.54, 0.54, 0.28, 28]} />
            <meshStandardMaterial
              color={idx === 1 ? "#2563eb" : "#1e293b"}
              metalness={0.45}
              roughness={0.25}
            />
          </mesh>
        ))}
      </group>

      <FlowStream
        points={[
          [-1.02, 0.45, 0.1],
          [0, 0.18, 0.25],
          [0.92, 0.25, 0],
        ]}
        packetColor="#2563eb"
        speed={0.55}
      />
      <FlowStream
        points={[
          [-0.92, -0.58, 0],
          [0, -0.18, 0.25],
          [0.92, -0.25, 0],
        ]}
        packetColor="#10b981"
        speed={0.5}
      />
    </group>
  );
}

/* 5. Authorized Website Security Audits */
function SecurityAuditScene() {
  const laserRef = useRef<THREE.Mesh>(null);
  const checksRef = useRef<Array<THREE.Mesh | null>>([]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const scanY = Math.sin(t * 1.6) * 0.72;
    if (laserRef.current) {
      laserRef.current.position.y = scanY;
    }
    const targets = [0.35, 0.0, -0.35];
    targets.forEach((y, idx) => {
      const m = checksRef.current[idx];
      if (!m) return;
      const dist = Math.abs(scanY - y);
      const highlight = dist < 0.25 ? 1.25 : 1;
      m.scale.setScalar(highlight);
    });
  });

  return (
    <group>
      {/* Browser Wireframe Window */}
      <RoundedBox args={[2.5, 1.75, 0.14]} radius={0.08}>
        <meshStandardMaterial color="#e2e8f0" transparent opacity={0.35} roughness={0.15} />
      </RoundedBox>
      <RoundedBox args={[2.5, 0.28, 0.16]} radius={0.05} position={[0, 0.72, 0.02]}>
        <meshStandardMaterial color="#0f172a" />
      </RoundedBox>

      {/* Code / Header / Auth Inspection Rows */}
      {[0.35, 0.0, -0.35].map((y, idx) => (
        <group key={y} position={[0, y, 0.08]}>
          <RoundedBox args={[1.45, 0.18, 0.04]} radius={0.03} position={[-0.22, 0, 0]}>
            <meshStandardMaterial color={idx === 0 ? "#2563eb" : "#64748b"} />
          </RoundedBox>
          <mesh
            position={[0.85, 0, 0.02]}
            ref={(el) => {
              checksRef.current[idx] = el;
            }}
          >
            <sphereGeometry args={[0.11, 18, 18]} />
            <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={0.45} />
          </mesh>
        </group>
      ))}

      {/* Sweeping Blue Laser Plane */}
      <mesh ref={laserRef} position={[0, 0, 0.18]}>
        <boxGeometry args={[2.7, 0.05, 0.26]} />
        <meshStandardMaterial color="#2563eb" emissive="#38bdf8" emissiveIntensity={1.1} transparent opacity={0.85} />
      </mesh>
    </group>
  );
}

/* 6. Authorized Penetration Testing */
function PenTestScene() {
  const probe1Ref = useRef<THREE.Mesh>(null);
  const probe2Ref = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const cycle1 = (t * 0.7) % 1;
    const cycle2 = (t * 0.7 + 0.5) % 1;

    if (probe1Ref.current) {
      const x = -2.2 + cycle1 * 1.45;
      probe1Ref.current.position.set(x, 0.25, 0.15);
      const scale = cycle1 > 0.85 ? Math.max(0.01, (1 - cycle1) * 6) : 1;
      probe1Ref.current.scale.setScalar(scale);
    }
    if (probe2Ref.current) {
      const x = -2.2 + cycle2 * 1.45;
      probe2Ref.current.position.set(x, -0.3, 0.2);
      const scale = cycle2 > 0.85 ? Math.max(0.01, (1 - cycle2) * 6) : 1;
      probe2Ref.current.scale.setScalar(scale);
    }
    if (ringRef.current) {
      const pulse = 1 + Math.sin(t * 4) * 0.06;
      ringRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <group>
      {/* Protected Target Core */}
      <RoundedBox args={[0.75, 0.75, 0.75]} radius={0.1} position={[1.1, 0, 0]}>
        <meshStandardMaterial color="#0f172a" metalness={0.5} roughness={0.25} />
      </RoundedBox>

      {/* Layered Firewall Shields */}
      <mesh position={[-0.55, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <cylinderGeometry args={[0.92, 0.92, 0.08, 6]} />
        <meshStandardMaterial color="#2563eb" transparent opacity={0.45} />
      </mesh>
      <mesh ref={ringRef} position={[-0.3, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.85, 0.04, 12, 36]} />
        <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={0.4} />
      </mesh>

      {/* Simulated Test Probes */}
      <mesh ref={probe1Ref}>
        <sphereGeometry args={[0.11, 16, 16]} />
        <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.65} />
      </mesh>
      <mesh ref={probe2Ref}>
        <sphereGeometry args={[0.11, 16, 16]} />
        <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={0.6} />
      </mesh>
    </group>
  );
}

/* 7. Website Security Hardening */
function SecurityHardeningScene() {
  const shackleRef = useRef<THREE.Mesh>(null);
  const armorLeftRef = useRef<THREE.Mesh>(null);
  const armorRightRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const lockFactor = (Math.sin(t * 1.4) + 1) * 0.5;
    if (shackleRef.current) {
      shackleRef.current.position.y = 0.62 + lockFactor * 0.16;
    }
    if (armorLeftRef.current) {
      armorLeftRef.current.position.x = -0.68 - lockFactor * 0.18;
    }
    if (armorRightRef.current) {
      armorRightRef.current.position.x = 0.68 + lockFactor * 0.18;
    }
  });

  return (
    <group position={[0, -0.1, 0]}>
      {/* Server Core */}
      <RoundedBox args={[0.92, 1.05, 0.92]} radius={0.08}>
        <meshStandardMaterial color="#0f172a" metalness={0.5} roughness={0.3} />
      </RoundedBox>
      {/* Status LEDs */}
      <mesh position={[-0.2, 0.2, 0.48]}>
        <sphereGeometry args={[0.06, 12, 12]} />
        <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={0.8} />
      </mesh>
      <mesh position={[0, 0.2, 0.48]}>
        <sphereGeometry args={[0.06, 12, 12]} />
        <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={0.8} />
      </mesh>

      {/* Modular Armor Plates */}
      <RoundedBox
        ref={armorLeftRef}
        args={[0.22, 0.92, 0.96]}
        radius={0.05}
        position={[-0.7, 0, 0]}
      >
        <meshStandardMaterial color="#2563eb" metalness={0.35} roughness={0.25} />
      </RoundedBox>
      <RoundedBox
        ref={armorRightRef}
        args={[0.22, 0.92, 0.96]}
        radius={0.05}
        position={[0.7, 0, 0]}
      >
        <meshStandardMaterial color="#2563eb" metalness={0.35} roughness={0.25} />
      </RoundedBox>

      {/* 3D Padlock Shackle */}
      <mesh ref={shackleRef} position={[0, 0.65, 0]}>
        <torusGeometry args={[0.36, 0.08, 14, 32, Math.PI]} />
        <meshStandardMaterial color="#38bdf8" metalness={0.65} roughness={0.2} />
      </mesh>
    </group>
  );
}

/* 8. Real Estate AI Automation */
function RealEstateScene() {
  const pinRef = useRef<THREE.Group>(null);
  const visitPinRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (pinRef.current) {
      pinRef.current.position.y = 0.85 + Math.sin(t * 2.2) * 0.12;
    }
    if (visitPinRef.current) {
      visitPinRef.current.rotation.y = t * 1.4;
    }
  });

  return (
    <group>
      {/* Architectural Villa / Tower */}
      <group position={[-1.35, -0.22, 0]}>
        <RoundedBox args={[1.1, 0.85, 0.85]} radius={0.04} position={[0, 0, 0]}>
          <meshStandardMaterial color="#f8fafc" roughness={0.25} />
        </RoundedBox>
        <RoundedBox args={[0.75, 0.55, 0.65]} radius={0.04} position={[0.15, 0.55, 0]}>
          <meshStandardMaterial color="#e2e8f0" roughness={0.25} />
        </RoundedBox>
        <RoundedBox args={[0.45, 0.25, 0.05]} radius={0.02} position={[-0.15, 0.08, 0.44]}>
          <meshStandardMaterial color="#2563eb" emissive="#2563eb" emissiveIntensity={0.25} />
        </RoundedBox>
        {/* Lead Location Pin */}
        <group ref={pinRef} position={[0.15, 0.9, 0]}>
          <mesh position={[0, 0.14, 0]}>
            <sphereGeometry args={[0.15, 18, 18]} />
            <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={0.35} />
          </mesh>
          <mesh position={[0, -0.04, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.1, 0.24, 16]} />
            <meshStandardMaterial color="#ef4444" />
          </mesh>
        </group>
      </group>

      {/* Auto-triggered WhatsApp Brochure Card */}
      <Float speed={2} floatIntensity={0.22}>
        <RoundedBox args={[0.74, 0.52, 0.1]} radius={0.05} position={[0.1, 0.3, 0.25]}>
          <meshStandardMaterial color="#22c55e" emissive="#16a34a" emissiveIntensity={0.25} />
        </RoundedBox>
      </Float>

      {/* Site-visit Calendar Pin (Right) */}
      <group position={[1.45, -0.1, 0]}>
        <RoundedBox args={[0.92, 0.78, 0.14]} radius={0.06}>
          <meshStandardMaterial color="#ffffff" />
        </RoundedBox>
        <RoundedBox args={[0.92, 0.22, 0.15]} radius={0.04} position={[0, 0.28, 0.01]}>
          <meshStandardMaterial color="#2563eb" />
        </RoundedBox>
        <mesh ref={visitPinRef} position={[0, -0.06, 0.18]}>
          <octahedronGeometry args={[0.16, 0]} />
          <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={0.45} />
        </mesh>
      </group>

      <FlowStream
        points={[
          [-0.85, 0.35, 0.1],
          [0.1, 0.3, 0.25],
          [1.02, -0.05, 0.1],
        ]}
        packetColor="#22c55e"
        speed={0.48}
      />
    </group>
  );
}

/* 9. Clinic / Healthcare AI Automation */
function HealthcareScene() {
  const crossRef = useRef<THREE.Group>(null);
  const queueBarsRef = useRef<Array<THREE.Mesh | null>>([]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (crossRef.current) {
      crossRef.current.rotation.y = Math.sin(t * 0.7) * 0.25;
    }
    queueBarsRef.current.forEach((bar, i) => {
      if (!bar) return;
      const h = 0.75 + Math.sin(t * 2.4 + i * 0.9) * 0.25;
      bar.scale.y = h;
    });
  });

  return (
    <group>
      {/* Clean 3D Medical Cross Hub */}
      <group ref={crossRef} position={[-1.35, 0.05, 0]}>
        <RoundedBox args={[0.36, 1.05, 0.26]} radius={0.06}>
          <meshStandardMaterial color="#2563eb" emissive="#1d4ed8" emissiveIntensity={0.3} />
        </RoundedBox>
        <RoundedBox args={[1.05, 0.36, 0.26]} radius={0.06}>
          <meshStandardMaterial color="#2563eb" emissive="#1d4ed8" emissiveIntensity={0.3} />
        </RoundedBox>
      </group>

      {/* WhatsApp Reminder Card */}
      <Float speed={2} floatIntensity={0.2}>
        <RoundedBox args={[0.72, 0.46, 0.1]} radius={0.05} position={[0.1, 0.48, 0.2]}>
          <meshStandardMaterial color="#22c55e" />
        </RoundedBox>
      </Float>

      {/* Appointment Slot Tablet */}
      <RoundedBox args={[0.85, 0.56, 0.1]} radius={0.05} position={[0.1, -0.45, 0.1]}>
        <meshStandardMaterial color="#38bdf8" />
      </RoundedBox>

      {/* Patient Queue Counter Bars */}
      <group position={[1.48, -0.25, 0]}>
        {[-0.26, 0, 0.26].map((x, idx) => (
          <mesh
            key={x}
            position={[x, 0.25, 0]}
            ref={(el) => {
              queueBarsRef.current[idx] = el;
            }}
          >
            <boxGeometry args={[0.16, 0.72, 0.18]} />
            <meshStandardMaterial color={idx === 2 ? "#10b981" : "#2563eb"} />
          </mesh>
        ))}
      </group>

      <FlowStream
        points={[
          [-0.85, 0.15, 0.1],
          [0.1, 0.48, 0.2],
          [1.2, 0.15, 0.05],
        ]}
        packetColor="#22c55e"
        speed={0.46}
      />
      <FlowStream
        points={[
          [-0.85, -0.1, 0.1],
          [0.1, -0.45, 0.15],
          [1.2, -0.15, 0.05],
        ]}
        packetColor="#38bdf8"
        speed={0.4}
      />
    </group>
  );
}

/* 10. Education Management System (EMS) Automation */
function EducationScene() {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (ringRef.current) {
      ringRef.current.rotation.y = t * 0.85;
    }
  });

  return (
    <group>
      {/* Campus / Open Book Core */}
      <group position={[-1.35, -0.05, 0]}>
        <RoundedBox args={[0.56, 0.82, 0.12]} radius={0.04} position={[-0.26, 0, 0.05]} rotation={[0, 0.28, 0]}>
          <meshStandardMaterial color="#f8fafc" />
        </RoundedBox>
        <RoundedBox args={[0.56, 0.82, 0.12]} radius={0.04} position={[0.26, 0, 0.05]} rotation={[0, -0.28, 0]}>
          <meshStandardMaterial color="#dbeafe" />
        </RoundedBox>
        {/* Cap Accent */}
        <mesh position={[0, 0.56, 0]} rotation={[0, Math.PI / 4, 0]}>
          <boxGeometry args={[0.55, 0.08, 0.55]} />
          <meshStandardMaterial color="#2563eb" />
        </mesh>
      </group>

      {/* Admission Form Slab */}
      <Float speed={1.7} floatIntensity={0.2}>
        <RoundedBox args={[0.76, 0.44, 0.1]} radius={0.05} position={[0.1, 0.46, 0.15]}>
          <meshStandardMaterial color="#38bdf8" />
        </RoundedBox>
      </Float>

      {/* Fee Reminder Ring */}
      <mesh ref={ringRef} position={[0.15, -0.45, 0.15]}>
        <torusGeometry args={[0.28, 0.07, 14, 32]} />
        <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={0.35} />
      </mesh>

      {/* Attendance & Parent Notification Cards (Right) */}
      <RoundedBox args={[0.82, 0.42, 0.12]} radius={0.05} position={[1.45, 0.42, 0]}>
        <meshStandardMaterial color="#2563eb" />
      </RoundedBox>
      <RoundedBox args={[0.82, 0.42, 0.12]} radius={0.05} position={[1.45, -0.35, 0]}>
        <meshStandardMaterial color="#22c55e" />
      </RoundedBox>

      <FlowStream
        points={[
          [-0.85, 0.2, 0.1],
          [0.1, 0.46, 0.15],
          [1.08, 0.42, 0.05],
        ]}
        packetColor="#2563eb"
        speed={0.48}
      />
      <FlowStream
        points={[
          [-0.85, -0.2, 0.1],
          [0.15, -0.45, 0.15],
          [1.08, -0.35, 0.05],
        ]}
        packetColor="#10b981"
        speed={0.44}
      />
    </group>
  );
}

/* 11. Hotel Management System (HMS) Automation */
function HospitalityScene() {
  const keycardRef = useRef<THREE.Group>(null);
  const windowsRef = useRef<Array<THREE.Mesh | null>>([]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (keycardRef.current) {
      keycardRef.current.rotation.y = Math.sin(t * 1.1) * 0.25 + 0.35;
      keycardRef.current.position.y = -0.38 + Math.sin(t * 1.8) * 0.08;
    }
    windowsRef.current.forEach((win, idx) => {
      if (!win) return;
      const lit = Math.sin(t * 2 + idx * 0.7) > 0;
      const mat = win.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = lit ? 0.65 : 0.1;
    });
  });

  const windowCoords: [number, number][] = [
    [-0.22, 0.42],
    [0.22, 0.42],
    [-0.22, 0.06],
    [0.22, 0.06],
    [-0.22, -0.3],
    [0.22, -0.3],
  ];

  return (
    <group>
      {/* Room-Grid Hotel Tower */}
      <group position={[-1.35, 0, 0]}>
        <RoundedBox args={[0.96, 1.5, 0.72]} radius={0.05}>
          <meshStandardMaterial color="#0f172a" metalness={0.35} roughness={0.3} />
        </RoundedBox>
        {windowCoords.map(([x, y], idx) => (
          <mesh
            key={`${x}-${y}`}
            position={[x, y, 0.37]}
            ref={(el) => {
              windowsRef.current[idx] = el;
            }}
          >
            <boxGeometry args={[0.24, 0.2, 0.03]} />
            <meshStandardMaterial color="#38bdf8" emissive="#2563eb" emissiveIntensity={0.35} />
          </mesh>
        ))}
      </group>

      {/* Hotel Keycard */}
      <group ref={keycardRef} position={[0.1, -0.38, 0.25]}>
        <RoundedBox args={[0.85, 0.54, 0.08]} radius={0.05}>
          <meshStandardMaterial color="#2563eb" metalness={0.3} roughness={0.25} />
        </RoundedBox>
        <RoundedBox args={[0.85, 0.12, 0.09]} radius={0.02} position={[0, 0.12, 0.01]}>
          <meshStandardMaterial color="#f59e0b" />
        </RoundedBox>
      </group>

      {/* Booking Confirmation & Housekeeping Nodes */}
      <RoundedBox args={[0.84, 0.46, 0.12]} radius={0.05} position={[1.4, 0.48, 0]}>
        <meshStandardMaterial color="#22c55e" />
      </RoundedBox>
      <RoundedBox args={[0.84, 0.46, 0.12]} radius={0.05} position={[1.4, -0.35, 0]}>
        <meshStandardMaterial color="#0ea5e9" />
      </RoundedBox>

      <FlowStream
        points={[
          [-0.85, 0.3, 0.1],
          [0.2, 0.52, 0.22],
          [0.98, 0.48, 0.05],
        ]}
        packetColor="#22c55e"
        speed={0.48}
      />
      <FlowStream
        points={[
          [-0.85, -0.25, 0.1],
          [0.15, -0.38, 0.25],
          [0.98, -0.35, 0.05],
        ]}
        packetColor="#38bdf8"
        speed={0.44}
      />
    </group>
  );
}

export default function AutomationSceneContent({ sceneId }: { sceneId: AutomationSceneId }) {
  switch (sceneId) {
    case "whatsapp":
      return <WhatsAppAutomationScene />;
    case "n8n":
      return <N8nWorkflowScene />;
    case "ai-support":
      return <AiSupportScene />;
    case "process-automation":
      return <ProcessAutomationScene />;
    case "security-audit":
      return <SecurityAuditScene />;
    case "pentest":
      return <PenTestScene />;
    case "hardening":
      return <SecurityHardeningScene />;
    case "real-estate":
      return <RealEstateScene />;
    case "healthcare":
      return <HealthcareScene />;
    case "education":
      return <EducationScene />;
    case "hospitality":
      return <HospitalityScene />;
  }
}
