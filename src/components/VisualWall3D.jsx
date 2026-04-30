import { Canvas } from '@react-three/fiber';
import { ContactShadows, Text } from '@react-three/drei';

function WallMesh() {
  return (
    <group position={[0, -0.52, 0]} rotation={[-0.06, -0.34, -0.01]} scale={0.76}>
      <mesh position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[9.8, 5.3]} />
        <meshStandardMaterial color="#ffffff" roughness={0.86} metalness={0.01} />
      </mesh>

      <mesh position={[-5.02, 0, 0.96]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[1.9, 5.3]} />
        <meshStandardMaterial color="#e5ecef" roughness={0.92} metalness={0.01} />
      </mesh>

      <mesh position={[0.2, 2.82, 0.16]} castShadow>
        <boxGeometry args={[11.4, 0.3, 0.44]} />
        <meshStandardMaterial color="#1f2731" roughness={0.46} metalness={0.13} />
      </mesh>

      <Text
        position={[-3.45, 1.74, 0.04]}
        fontSize={0.38}
        color="#252b33"
        anchorX="left"
        anchorY="middle"
        maxWidth={2.8}
      >
        {`9-7, AI/F5F\nQiantang District\nHangzhou China`}
      </Text>

      <Text
        position={[-3.55, 0.1, 0.05]}
        fontSize={0.84}
        color="#2f353e"
        anchorX="left"
        anchorY="middle"
        lineHeight={0.88}
      >
        {`08-2018, START\nBIGPICTURE`}
      </Text>

      <Text
        position={[1.15, -0.52, 0.1]}
        fontSize={1.02}
        color="#0f1724"
        anchorX="center"
        anchorY="middle"
        lineHeight={0.9}
      >
        {`PEOPLE\nBRAND\nPLEASURE`}
      </Text>

      <Text
        position={[1.15, 0.1, 0.11]}
        fontSize={0.14}
        color="#2e333a"
        anchorX="center"
        anchorY="middle"
        maxWidth={3.4}
      >
        {`WE SPECIALIZE · PLANNING · OUTDOOR\nADVERTISING · PRODUCTION EVENT`}
      </Text>

      <Text
        position={[2.9, 1.18, 0.09]}
        fontSize={0.13}
        color="#30363d"
        anchorX="left"
        anchorY="middle"
        maxWidth={2.35}
      >
        {`Diversity breathes life into our existence.\nWe embrace pleasure and share ideas.`}
      </Text>

      <Text
        position={[3.34, -1.42, 0.1]}
        fontSize={0.24}
        color="#2e343c"
        anchorX="left"
        anchorY="middle"
      >
        {`BIGPICTURE`}
      </Text>
    </group>
  );
}

export function VisualWall3D() {
  return (
    <div className="bp-wall-canvas" aria-label="3D visual wall">
      <Canvas shadows dpr={[1, 1.6]} camera={{ position: [0, 0.2, 10.4], fov: 29 }}>
        <color attach="background" args={["#e8e8e8"]} />
        <ambientLight intensity={0.34} />
        <hemisphereLight intensity={1.1} color="#ffffff" groundColor="#d2d7dd" />
        <directionalLight
          castShadow
          position={[3.4, 6.8, 5.5]}
          intensity={1.24}
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <directionalLight position={[-3.2, 3.4, 2.4]} intensity={0.25} />

        <WallMesh />

        <ContactShadows position={[0, -2.6, 0]} opacity={0.22} scale={12.8} blur={1.8} far={3.8} />
      </Canvas>
    </div>
  );
}
