import { Box, OrbitControls, Sphere, Torus, useKeyboardControls } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { RigidBody, quat } from "@react-three/rapier";
import { useRef, useState } from "react";
import { Controls } from "../App";

import * as THREE from "three";

export const Experience = ({ onTurnChange, onGameEnd, onGameReset }) => {
  const [hover, setHover] = useState(false);
  const cube = useRef();
  const [start, setStart] = useState(false);
  const kicker = useRef();
  const isOnFloor = useRef(true);
  const speed = useRef(2);
  const totalAngle = useRef(0);

  const jump = () => {
    if (isOnFloor.current) {
      cube.current.applyImpulse({ x: 0, y: 5, z: 0 });
      isOnFloor.current = false;
    }
  };

  const jumpPressed = useKeyboardControls((state) => state[Controls.jump]);
  const leftPressed = useKeyboardControls((state) => state[Controls.left]);
  const rightPressed = useKeyboardControls((state) => state[Controls.right]);
  const backPressed = useKeyboardControls((state) => state[Controls.back]);
  const forwardPressed = useKeyboardControls(
    (state) => state[Controls.forward]
  );

  const handleMovement = () => {
    if (!isOnFloor.current) {
      return;
    }
    if (rightPressed) {
      cube.current.applyImpulse({ x: 0.2, y: 0, z: 0 });
    }
    if (leftPressed) {
      cube.current.applyImpulse({ x: -0.2, y: 0, z: 0 });
    }

    if (forwardPressed) {
      cube.current.applyImpulse({ x: 0, y: 0, z: -0.2 });
    }
    if (backPressed) {
      cube.current.applyImpulse({ x: 0, y: 0, z: 0.2 });
    }
  };

  const resetGame = () => {
    if (!cube.current || !kicker.current) return;

    const finishedTurns = Math.floor(totalAngle.current / (Math.PI * 2));
    if (onGameEnd) {
      onGameEnd(finishedTurns);
    }
    if (onTurnChange) {
      onTurnChange(0);
    }
    if (onGameReset) {
      onGameReset();
    }

    // Сбрасываем положение и скорость кубика
    cube.current.setTranslation({ x: -2.5, y: 1, z: 0 });
    cube.current.setLinvel({ x: 0, y: 0, z: 0 }, true);
    cube.current.setAngvel({ x: 0, y: 0, z: 0 }, true);

    // Сбрасываем вращение "кикера" и скорость
    kicker.current.setNextKinematicRotation(new THREE.Quaternion());
    speed.current = 2;
    totalAngle.current = 0;

    // Сбрасываем состояние игры
    isOnFloor.current = true;
    setStart(false);
    setHover(false);
  };

  useFrame((_state, delta) => {
    if (jumpPressed) {
      jump();
    }
    handleMovement();

    // Если кубик упал ниже платформы — перезапускаем игру
    if (cube.current) {
      const { y } = cube.current.translation();
      if (y < -1) {
        resetGame();
        return;
      }
    }

    if (!start) {
      return;
    }
    const curRotation = quat(kicker.current.rotation());
    const increment = delta * speed.current;

    // Считаем накопленный угол и обороты
    totalAngle.current += increment;
    if (onTurnChange) {
      const turns = Math.floor(totalAngle.current / (Math.PI * 2));
      onTurnChange(turns);
    }

    const incrementRotation = new THREE.Quaternion().setFromAxisAngle(
      new THREE.Vector3(0, 1, 0),
      increment
    );
    curRotation.multiply(incrementRotation);
    kicker.current.setNextKinematicRotation(curRotation);

    speed.current += delta/5;
  });


  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[-10, 10, 0]} intensity={0.4} />
      <OrbitControls />

      <RigidBody
        position={[-2.5, 1, 0]}
        ref={cube}
        canSleep={false}
        onCollisionEnter={({ other }) => {
          if (other.rigidBodyObject.name === "floor") {
            isOnFloor.current = true;
          }
        }}
        onCollisionExit={({ other }) => {
          if (other.rigidBodyObject.name === "floor") {
            isOnFloor.current = false;
          }
        }}
      >
        <Box
          onPointerEnter={() => setHover(true)}
          onPointerLeave={() => setHover(false)}
          onClick={() => setStart(true)}
        >
          <meshBasicMaterial color={hover ? "hotpink" : "royalblue"} />
        </Box>
      </RigidBody>

      <RigidBody>
        <Box position={[3, 3, -3]}>
          <meshBasicMaterial color="brown" />
        </Box>
      </RigidBody>
      <RigidBody>
        <Box position={[3, 5, -3]}>
          <meshBasicMaterial color="orange" />
        </Box>
      </RigidBody>
      <RigidBody>
        <Box position={[3, 4, -3]}>
          <meshBasicMaterial color="red" />
        </Box>
      </RigidBody>
      <RigidBody colliders="trimesh">
        <Torus position={[4, 2, 3]}>
          <meshBasicMaterial color="white" />
        </Torus>
      </RigidBody>
      <RigidBody colliders="ball">
        <Sphere position={[-1, 1, -1]}>
          <meshBasicMaterial color="white" />
        </Sphere>
      </RigidBody>

      <RigidBody type="kinematicPosition" position={[0, 0.75, 0]} ref={kicker}>
        <group position={[2.5, 0, 0]}>
          <Box args={[5, 0.5, 0.5]}>
            <meshBasicMaterial color="peachpuff" />
          </Box>
        </group>
      </RigidBody>

      <RigidBody type="fixed" name="floor">
        <Box position={[0, 0, 0]} args={[10, 1, 10]}>
          <meshBasicMaterial color="springgreen" />
        </Box>
      </RigidBody>
    </>
  );
};