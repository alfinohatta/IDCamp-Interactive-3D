"use client";

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { cn } from '@/lib/utils';

type ThreeDCharacterProps = {
  style: 'torus' | 'sphere' | 'icosahedron' | 'wireframe' | 'metal' | 'glass' | 'abstract' | 'minimal' | 'funky';
  className?: string;
};

const ThreeDCharacter = ({ style, className }: ThreeDCharacterProps) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const currentMount = mountRef.current;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    currentMount.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    let object: THREE.Mesh;

    switch (style) {
      case 'torus':
        const torusGeometry = new THREE.TorusKnotGeometry(1.5, 0.5, 100, 16);
        const torusMaterial = new THREE.MeshStandardMaterial({ color: 0x9370DB, metalness: 0.8, roughness: 0.1 });
        object = new THREE.Mesh(torusGeometry, torusMaterial);
        break;
      case 'sphere':
        const sphereGeometry = new THREE.SphereGeometry(1.5, 32, 32);
        const sphereMaterial = new THREE.MeshStandardMaterial({ color: 0xF0E68C, metalness: 0.4, roughness: 0.4 });
        object = new THREE.Mesh(sphereGeometry, sphereMaterial);
        break;
      case 'icosahedron':
        const icosahedronGeometry = new THREE.IcosahedronGeometry(1.8);
        const icosahedronMaterial = new THREE.MeshStandardMaterial({ color: 0xADD8E6, metalness: 0.1, roughness: 0.6 });
        object = new THREE.Mesh(icosahedronGeometry, icosahedronMaterial);
        break;
      case 'wireframe':
        const dodecahedronGeometry = new THREE.DodecahedronGeometry(1.8);
        const wireframeMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true });
        object = new THREE.Mesh(dodecahedronGeometry, wireframeMaterial);
        break;
      case 'metal':
        const boxGeometry = new THREE.BoxGeometry(2, 2, 2);
        const metalMaterial = new THREE.MeshStandardMaterial({ color: 0xb0c4de, metalness: 1.0, roughness: 0.2 });
        object = new THREE.Mesh(boxGeometry, metalMaterial);
        break;
      case 'glass':
        const coneGeometry = new THREE.ConeGeometry(1.5, 3, 32);
        const glassMaterial = new THREE.MeshPhysicalMaterial({
            color: 0xffffff,
            metalness: 0,
            roughness: 0,
            transmission: 1.0,
            ior: 1.5,
        });
        object = new THREE.Mesh(coneGeometry, glassMaterial);
        break;
      case 'abstract':
          const cylinderGeometry = new THREE.CylinderGeometry(1, 1, 2.5, 32);
          const abstractMaterial = new THREE.MeshNormalMaterial();
          object = new THREE.Mesh(cylinderGeometry, abstractMaterial);
          break;
      case 'minimal':
          const planeGeometry = new THREE.PlaneGeometry(2.5, 2.5);
          const minimalMaterial = new THREE.MeshPhongMaterial({ color: 0xf0f0f0, side: THREE.DoubleSide, shininess: 80 });
          object = new THREE.Mesh(planeGeometry, minimalMaterial);
          break;
      case 'funky':
          const capsuleGeometry = new THREE.CapsuleGeometry(1, 1, 4, 8);
          const funkyMaterial = new THREE.MeshLambertMaterial({ color: 0xff69b4, emissive: 0x111111 });
          object = new THREE.Mesh(capsuleGeometry, funkyMaterial);
          break;
      default:
        const defaultGeometry = new THREE.BoxGeometry(2, 2, 2);
        const defaultMaterial = new THREE.MeshStandardMaterial({ color: 0x9370DB });
        object = new THREE.Mesh(defaultGeometry, defaultMaterial);
        break;
    }
    
    object.castShadow = true;
    object.receiveShadow = true;
    group.add(object);

    const groundGeometry = new THREE.PlaneGeometry(20, 20);
    const groundMaterial = new THREE.ShadowMaterial({ opacity: 0.2 });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.receiveShadow = true;
    ground.position.y = -2.5;
    ground.rotation.x = -Math.PI / 2;
    scene.add(ground);

    const hemiLight = new THREE.HemisphereLight( 0xffffff, 0x888888, 1.5 );
    hemiLight.position.set( 0, 20, 0 );
    scene.add( hemiLight );

    const dirLight = new THREE.DirectionalLight( 0xffffff, 1.8 );
    dirLight.position.set( -5, 10, 7.5 );
    dirLight.castShadow = true;
    dirLight.shadow.camera.top = 5;
    dirLight.shadow.camera.bottom = -5;
    dirLight.shadow.camera.left = -5;
    dirLight.shadow.camera.right = 5;
    dirLight.shadow.camera.near = 0.1;
    dirLight.shadow.camera.far = 40;
    scene.add( dirLight );

    let mouseX = 0;
    const onMouseMove = (event: MouseEvent) => {
        mouseX = (event.clientX / window.innerWidth) - 0.5;
    }
    document.addEventListener('mousemove', onMouseMove);

    const animate = () => {
      requestAnimationFrame(animate);
      group.rotation.y += 0.003 + (mouseX * 0.01);
      group.rotation.x += 0.001;

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (currentMount) {
        camera.aspect = currentMount.clientWidth / currentMount.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('mousemove', onMouseMove);
      if (currentMount) {
        currentMount.removeChild(renderer.domElement);
      }
      object.geometry.dispose();
      if (Array.isArray(object.material)) {
        object.material.forEach(m => m.dispose());
      } else {
        object.material.dispose();
      }
      groundGeometry.dispose();
      groundMaterial.dispose();
      renderer.dispose();
    };
  }, [style]);

  return <div ref={mountRef} className={cn("w-full h-full min-h-[300px] md:min-h-[400px]", className)} />;
};

export default ThreeDCharacter;
