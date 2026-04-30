import { OrbitControls, Text } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';

const nodes = [
  { id: 'identity', label: 'Identity', color: '#f4f7fb', position: [-3.1, 0.25, -1.8] },
  { id: 'service', label: 'Service', color: '#8fd8ff', position: [-1.05, 0.25, 1.7] },
  { id: 'capital', label: 'Capital', color: '#d8dde7', position: [1.35, 0.25, -1.4] },
  { id: 'delivery', label: 'Delivery', color: '#b8fff0', position: [3.2, 0.25, 1.25] },
];

const SpaceNode = ({ node, active, onSelect }) => {
  const ref = useRef();

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.position.y = node.position[1] + Math.sin(clock.elapsedTime * 1.2 + node.position[0]) * 0.06;
  });

  return (
    <group ref={ref} position={node.position}>
      <mesh onClick={() => onSelect(node)} onPointerOver={() => onSelect(node)}>
        <sphereGeometry args={[active ? 0.26 : 0.2, 32, 32]} />
        <meshStandardMaterial color={node.color} emissive={node.color} emissiveIntensity={active ? 0.75 : 0.28} roughness={0.22} metalness={0.1} />
      </mesh>
      <Text position={[0, 0.48, 0]} fontSize={0.16} color="#f7f7f4" anchorX="center" anchorY="middle">
        {node.label}
      </Text>
    </group>
  );
};

const SpaceModel = ({ activeId, onSelect, compact = false }) => {
  const groupRef = useRef();
  const ringGeometry = useMemo(() => [3.7, 3.72, 96], []);

  useFrame(({ clock, pointer }) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = clock.elapsedTime * 0.08 + pointer.x * 0.16;
    groupRef.current.rotation.x = -0.08 + pointer.y * 0.04;
  });

  return (
    <group ref={groupRef} position={[0, compact ? -0.35 : -0.12, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[4.4, 96]} />
        <meshStandardMaterial color="#111418" roughness={0.7} metalness={0.18} />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]}>
        <ringGeometry args={ringGeometry} />
        <meshStandardMaterial color="#eef1f2" emissive="#9adcf8" emissiveIntensity={0.2} roughness={0.35} metalness={0.55} />
      </mesh>

      {[0, 1, 2, 3].map(index => (
        <mesh key={index} rotation={[-Math.PI / 2, 0, index * Math.PI * 0.25]} position={[0, 0.02 + index * 0.004, 0]}>
          <ringGeometry args={[1.15 + index * 0.64, 1.16 + index * 0.64, 96]} />
          <meshStandardMaterial color={index % 2 ? '#343a43' : '#d5dbe2'} emissive="#6ec8f5" emissiveIntensity={0.05} />
        </mesh>
      ))}

      <mesh position={[0, 0.34, 0]}>
        <boxGeometry args={[1.35, 0.18, 1.35]} />
        <meshStandardMaterial color="#f5f5ef" roughness={0.26} metalness={0.12} />
      </mesh>
      <Text position={[0, 0.55, 0]} fontSize={0.18} color="#111315" anchorX="center" anchorY="middle">
        OPC CORE
      </Text>

      {nodes.map(node => (
        <SpaceNode key={node.id} node={node} active={activeId === node.id} onSelect={onSelect} />
      ))}

      {nodes.map((node, index) => (
        <mesh key={`line-${node.id}`} position={[node.position[0] / 2, 0.08, node.position[2] / 2]} rotation={[-Math.PI / 2, 0, Math.atan2(node.position[0], node.position[2])]}>
          <planeGeometry args={[0.018, Math.hypot(node.position[0], node.position[2])]} />
          <meshBasicMaterial color={index % 2 ? '#7bd8ff' : '#f4f7fb'} transparent opacity={0.42} />
        </mesh>
      ))}
    </group>
  );
};

export const OPCSpaceCanvas = ({ activeId = 'identity', onSelect = () => {}, compact = false }) => (
  <Canvas camera={{ position: compact ? [0, 5.3, 6.8] : [0, 4.7, 6.2], fov: compact ? 48 : 44 }} dpr={[1, 1.75]} shadows>
    <color attach="background" args={['#08090b']} />
    <ambientLight intensity={0.75} />
    <directionalLight position={[3, 6, 4]} intensity={1.35} castShadow />
    <pointLight position={[-3.5, 2.5, -2]} color="#8bdcff" intensity={2.2} />
    <SpaceModel activeId={activeId} onSelect={onSelect} compact={compact} />
    <OrbitControls enablePan={false} enableZoom={!compact} minDistance={4.8} maxDistance={8.5} maxPolarAngle={Math.PI / 2.1} />
  </Canvas>
);

export const SPACE_NODES = nodes;
