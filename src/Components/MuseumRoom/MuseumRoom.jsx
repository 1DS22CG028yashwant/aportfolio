import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
import { PointerLockControls, Html, Text } from '@react-three/drei';
import { TextureLoader, Vector3 } from 'three';
import { useRef, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const artworks = [
  {
    url: '/images/DSCN0072.JPG',
    position: [-6, 2, -9.9],
    rotation: [0, 0, 0],
    title: 'Sunlit Forest',
    desc: 'Photography, 2020',
  },
  {
    url: '/images/DSCN0054.JPG',
    position: [0, 2, -9.9],
    rotation: [0, 0, 0],
    title: 'Golden Retriever',
    desc: 'Portrait, 2021',
  },
  {
    url: '/images/DSCN0109.JPG',
    position: [6, 2, -9.9],
    rotation: [0, 0, 0],
    title: 'Mountain Range',
    desc: 'Landscape, 2022',
  },
  {
    url: '/images/DSCN0075.JPG',
    position: [-9.9, 2, -6],
    rotation: [0, Math.PI / 2, 0],
    title: 'Retro Car',
    desc: 'Film Still, 2019',
  },
  {
    url: '/images/DSCN0061.JPG',
    position: [-9.9, 2, 0],
    rotation: [0, Math.PI / 2, 0],
    title: 'Minimalist Interior',
    desc: 'Design Concept, 2023',
  },
  {
    url: '/images/DSCN0029.JPG',
    position: [9.9, 2, 6],
    rotation: [0, -Math.PI / 2, 0],
    title: 'Blooming Flower',
    desc: 'Macro Shot, 2021',
  },
  {
    url: '/images/DSCN0143.JPG',
    position: [9.9, 2, 0],
    rotation: [0, -Math.PI / 2, 0],
    title: 'Neon Lights',
    desc: 'Night Street, 2022',
  },
  {
    url: '/images/DSCN0053.JPG',
    position: [-6, 2, 9.9],
    rotation: [0, Math.PI, 0],
    title: 'Calm Waters',
    desc: 'Lake View, 2020',
  },
  {
    url: '/images/DSCN0089.JPG',
    position: [0, 2, 9.9],
    rotation: [0, Math.PI, 0],
    title: 'Architecture Geometry',
    desc: 'Abstract, 2018',
  },
];

function Player({ speed = 0.1 }) {
  const { camera } = useThree();
  const keys = useRef({});

  useEffect(() => {
    const down = (e) => (keys.current[e.key.toLowerCase()] = true);
    const up = (e) => (keys.current[e.key.toLowerCase()] = false);
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, []);

  useFrame(() => {
    const direction = new Vector3();
    const forward = keys.current['w'] ? 1 : keys.current['s'] ? -1 : 0;
    const strafe = keys.current['d'] ? 1 : keys.current['a'] ? -1 : 0;

    if (forward !== 0) {
      camera.getWorldDirection(direction);
      direction.y = 0;
      direction.normalize().multiplyScalar(forward * speed);
      camera.position.add(direction);
    }

    if (strafe !== 0) {
      camera.getWorldDirection(direction);
      direction.y = 0;
      direction.normalize().cross(camera.up);
      direction.multiplyScalar(strafe * speed);
      camera.position.add(direction);
    }

    camera.position.x = Math.max(-9.5, Math.min(9.5, camera.position.x));
    camera.position.z = Math.max(-9.5, Math.min(9.5, camera.position.z));
  });

  return <PointerLockControls />;
}

function Frame({ position, rotation, url, title, desc, onClick }) {
  const texture = useLoader(TextureLoader, url);
  const [hovered, setHovered] = useState(false);

  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, 0, -0.02]}>
        <planeGeometry args={[2.8, 2.3]} />
        <meshStandardMaterial color="#5a3825" />
      </mesh>
      <mesh
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={() => onClick({ url, title, desc, position, rotation })}
      >
        <planeGeometry args={[2.5, 2]} />
        <meshStandardMaterial map={texture} />
      </mesh>
      {hovered && (
        <Html distanceFactor={10}>
          <div style={{
            background: 'rgba(0,0,0,0.75)',
            color: 'white',
            padding: '6px 10px',
            borderRadius: '6px',
            fontSize: '0.75rem',
            maxWidth: '180px'
          }}>
            <strong>{title}</strong><br />
            {desc}
          </div>
        </Html>
      )}
    </group>
  );
}

function CenterpieceWithPlaque({ texture }) {
  const groupRef = useRef();
  const { camera } = useThree();
  const [showPlaque, setShowPlaque] = useState(false);

  useFrame(() => {
    if (groupRef.current) {
      const distance = camera.position.distanceTo(groupRef.current.position);
      setShowPlaque(distance < 3.5);
    }
  });

  return (
    <group ref={groupRef} position={[0, 2.5, 0]}>
      <mesh position={[-0.9, 2.5, 0]}>
        <cylinderGeometry args={[0.01, 0.01, 2.5]} />
        <meshStandardMaterial color="black" />
      </mesh>
      <mesh position={[0.9, 2.5, 0]}>
        <cylinderGeometry args={[0.01, 0.01, 2.5]} />
        <meshStandardMaterial color="black" />
      </mesh>
      <mesh position={[0, 0, -0.02]}>
        <planeGeometry args={[2.4, 3.2]} />
        <meshStandardMaterial color="#5a3825" />
      </mesh>
      <mesh>
        <planeGeometry args={[2, 3]} />
        <meshStandardMaterial map={texture} />
      </mesh>
      <mesh position={[0, -2.1, 0]}>
        <boxGeometry args={[2, 0.6, 0.4]} />
        <meshStandardMaterial color="#f1f1ea" />
      </mesh>
      {showPlaque && (
        <Text
          position={[0, -1.75, 0.26]}
          fontSize={0.15}
          color="black"
          anchorX="center"
          anchorY="middle"
          maxWidth={1.8}
        >
          The Crowned One{"\n"}Oil on Canvas, 2023
        </Text>
      )}
    </group>
  );
}

export default function MuseumRoom() {
  const navigate = useNavigate();
  const glassTexture = useLoader(TextureLoader, '/images/DSCN1118.JPG');
  const [selectedArt, setSelectedArt] = useState(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === 'Space') {
        setVisible(false);
        setTimeout(() => setSelectedArt(null), 300);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (selectedArt) {
      setTimeout(() => setVisible(true), 50);
    }
  }, [selectedArt]);

  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <button
        onClick={() => navigate('/')}
        style={{
          position: 'absolute',
          top: 20,
          left: 20,
          zIndex: 10,
          padding: '10px 15px',
          fontSize: '1rem',
          borderRadius: '6px',
          background: '#111',
          color: 'white',
          border: 'none',
          cursor: 'pointer'
        }}
      >
        ⬅ Exit Museum
      </button>

      <Canvas camera={{ position: [0, 1.6, 5] }} shadows>
        <ambientLight intensity={0.7} />
        <spotLight position={[0, 10, 0]} angle={0.4} penumbra={1} intensity={1.8} castShadow />
        <directionalLight position={[0, 3, -9]} intensity={1.2} />
        <directionalLight position={[0, 3, 9]} intensity={1.2} />
        <directionalLight position={[-9, 3, 0]} intensity={1.2} />
        <directionalLight position={[9, 3, 0]} intensity={1.2} />

        <Player />

        {/* Floor */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[20, 20]} />
          <meshStandardMaterial color="#f0ece2" />
        </mesh>

        {/* Ceiling */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 5, 0]}>
          <planeGeometry args={[20, 20]} />
          <meshStandardMaterial color="#fdfdfd" />
        </mesh>

        {/* Walls */}
        <mesh position={[0, 2.5, -10]}>
          <planeGeometry args={[20, 5]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        <mesh position={[0, 2.5, 10]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[20, 5]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        <mesh position={[-10, 2.5, 0]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[20, 5]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        <mesh position={[10, 2.5, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[20, 5]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>

        {/* Wall artworks */}
        {artworks.map((art, i) => (
          <Frame key={i} {...art} onClick={setSelectedArt} />
        ))}

        {/* Centerpiece */}
        <CenterpieceWithPlaque texture={glassTexture} />

        {/* Floating Panel near artwork */}
        {selectedArt && (
          <Html
            position={[
              selectedArt.position[0],
              selectedArt.position[1] + 1.5,
              selectedArt.position[2] + (selectedArt.rotation[1] === Math.PI ? -0.6 : 0.6)
            ]}
            rotation={selectedArt.rotation}
            distanceFactor={5}
            transform
            occlude
          >
            <div style={{
              background: 'rgba(255,255,255,0.95)',
              border: '2px solid #333',
              borderRadius: '10px',
              padding: '10px 14px',
              maxWidth: '240px',
              textAlign: 'center',
              boxShadow: '0 4px 12px rgba(0,0,0,0.25)',
              opacity: visible ? 1 : 0,
              transform: `scale(${visible ? 1 : 0.9})`,
              transition: 'opacity 0.3s ease, transform 0.3s ease'
            }}>
              <img
                src={selectedArt.url}
                alt={selectedArt.title}
                style={{
                  width: '100%',
                  borderRadius: '6px',
                  marginBottom: '8px',
                  cursor: 'zoom-in',
                }}
                onClick={() => window.open(selectedArt.url, '_blank')}
              />
              <strong>{selectedArt.title}</strong>
              <p style={{ fontSize: '0.8rem', color: '#333', marginTop: '4px' }}>
                {selectedArt.desc} — A striking piece of visual storytelling.
              </p>
              <div style={{ fontSize: '0.7rem', marginTop: '6px', opacity: 0.6 }}>
                Press <kbd>Space</kbd> to close
              </div>
            </div>
          </Html>
        )}
      </Canvas>
    </div>
  );
}
