/**
 * 3D Robot Overlay for Portfolio
 * Cute pastel robot that walks around the page
 * Completely separate from the main site - does not interfere with existing code
 */

(function () {
    'use strict';

    // Create canvas overlay (now covers full screen but transparent)
    const canvas = document.createElement('canvas');
    canvas.id = 'robot-overlay-canvas';
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.zIndex = '9999';
    canvas.style.pointerEvents = 'none'; // Don't block clicks
    document.body.appendChild(canvas);

    // Get canvas dimensions
    const canvasWidth = window.innerWidth;
    const canvasHeight = window.innerHeight;

    // Three.js Scene Setup
    const scene = new THREE.Scene();
    scene.background = null; // Transparent background

    // Camera
    const camera = new THREE.OrthographicCamera(
        -canvasWidth / 300,
        canvasWidth / 300,
        canvasHeight / 300,
        -canvasHeight / 300,
        0.1,
        1000
    );
    camera.position.set(0, 0, 10);
    camera.lookAt(0, 0, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        alpha: true // Transparent background
    });
    renderer.setSize(canvasWidth, canvasHeight);
    renderer.setPixelRatio(window.devicePixelRatio);

    // Soft lighting for cute look
    const ambientLight = new THREE.AmbientLight(0xffffff, 1);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0xffc0e5, 0.5);
    pointLight1.position.set(2, 2, 2);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xb4d4ff, 0.5);
    pointLight2.position.set(-2, 1, 2);
    scene.add(pointLight2);

    // Create cute pastel robot
    function createCuteRobot() {
        const robot = new THREE.Group();

        // Body (light pastel blue)
        const bodyGeometry = new THREE.BoxGeometry(0.8, 1, 0.6);
        const bodyMaterial = new THREE.MeshStandardMaterial({
            color: 0xb4d4ff, // Light baby blue
            metalness: 0.2,
            roughness: 0.8
        });
        const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
        body.position.y = 0.5;
        robot.add(body);

        // Head (rounded, light pink)
        const headGeometry = new THREE.BoxGeometry(0.7, 0.6, 0.6);
        const headMaterial = new THREE.MeshStandardMaterial({
            color: 0xffc0e5, // Light pink
            metalness: 0.1,
            roughness: 0.9
        });
        const head = new THREE.Mesh(headGeometry, headMaterial);
        head.position.y = 1.3;
        robot.add(head);

        // Eyes (big and cute)
        const eyeGeometry = new THREE.SphereGeometry(0.12, 16, 16);
        const eyeMaterial = new THREE.MeshStandardMaterial({
            color: 0x000000
        });

        const leftEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
        leftEye.position.set(-0.15, 1.35, 0.32);
        robot.add(leftEye);

        const rightEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
        rightEye.position.set(0.15, 1.35, 0.32);
        robot.add(rightEye);

        // Eye highlights (make eyes sparkle)
        const highlightGeometry = new THREE.SphereGeometry(0.04, 8, 8);
        const highlightMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff });

        const leftHighlight = new THREE.Mesh(highlightGeometry, highlightMaterial);
        leftHighlight.position.set(-0.12, 1.38, 0.38);
        robot.add(leftHighlight);

        const rightHighlight = new THREE.Mesh(highlightGeometry, highlightMaterial);
        rightHighlight.position.set(0.18, 1.38, 0.38);
        robot.add(rightHighlight);

        // Antenna (cute pastel yellow)
        const antennaGeometry = new THREE.CylinderGeometry(0.03, 0.03, 0.3);
        const antennaMaterial = new THREE.MeshStandardMaterial({ color: 0xfff4cc });
        const antenna = new THREE.Mesh(antennaGeometry, antennaMaterial);
        antenna.position.y = 1.75;
        robot.add(antenna);

        const antennaBallGeometry = new THREE.SphereGeometry(0.1);
        const antennaBallMaterial = new THREE.MeshStandardMaterial({
            color: 0xffeb99, // Pastel yellow
            emissive: 0xffeb99,
            emissiveIntensity: 0.3
        });
        const antennaBall = new THREE.Mesh(antennaBallGeometry, antennaBallMaterial);
        antennaBall.position.y = 1.9;
        robot.add(antennaBall);

        // Arms (light lavender)
        const armGeometry = new THREE.BoxGeometry(0.15, 0.6, 0.15);
        const armMaterial = new THREE.MeshStandardMaterial({
            color: 0xe0d4ff // Light lavender
        });

        const leftArm = new THREE.Mesh(armGeometry, armMaterial);
        leftArm.position.set(-0.5, 0.6, 0);
        robot.add(leftArm);

        const rightArm = new THREE.Mesh(armGeometry, armMaterial);
        rightArm.position.set(0.5, 0.6, 0);
        robot.add(rightArm);

        // Legs (same as body color)
        const legGeometry = new THREE.BoxGeometry(0.25, 0.5, 0.25);

        const leftLeg = new THREE.Mesh(legGeometry, bodyMaterial);
        leftLeg.position.set(-0.2, -0.25, 0);
        robot.add(leftLeg);

        const rightLeg = new THREE.Mesh(legGeometry, bodyMaterial);
        rightLeg.position.set(0.2, -0.25, 0);
        robot.add(rightLeg);

        // Heart on chest (pastel pink)
        const heartShape = new THREE.Shape();
        heartShape.moveTo(0, 0);
        heartShape.bezierCurveTo(0, -0.05, -0.1, -0.05, -0.1, 0);
        heartShape.bezierCurveTo(-0.1, 0.05, 0, 0.1, 0, 0.15);
        heartShape.bezierCurveTo(0, 0.1, 0.1, 0.05, 0.1, 0);
        heartShape.bezierCurveTo(0.1, -0.05, 0, -0.05, 0, 0);

        const heartGeometry = new THREE.ExtrudeGeometry(heartShape, {
            depth: 0.05,
            bevelEnabled: false
        });
        const heartMaterial = new THREE.MeshStandardMaterial({
            color: 0xffb3d9,
            emissive: 0xffb3d9,
            emissiveIntensity: 0.2
        });
        const heart = new THREE.Mesh(heartGeometry, heartMaterial);
        heart.position.set(0, 0.7, 0.32);
        heart.rotation.z = Math.PI;
        robot.add(heart);

        return robot;
    }

    // Robot instance
    let robot = createCuteRobot();
    scene.add(robot);

    // Walking animation variables
    let time = 0;
    let walkProgress = 0;
    let robotPosition = { x: -5, y: -2 };
    let targetPosition = { x: 5, y: -2 };
    let walkSpeed = 0.02;
    let facingRight = true;

    // Random walk waypoints
    const waypoints = [];
    const numWaypoints = 5;

    function generateWaypoints() {
        waypoints.length = 0;
        for (let i = 0; i < numWaypoints; i++) {
            waypoints.push({
                x: (Math.random() - 0.5) * (canvasWidth / 150),
                y: -canvasHeight / 300 + 1.5
            });
        }
    }

    generateWaypoints();
    let currentWaypointIndex = 0;
    targetPosition = waypoints[0];

    // Animation loop
    function animate() {
        requestAnimationFrame(animate);

        time += 0.05;

        // Move towards target
        const dx = targetPosition.x - robotPosition.x;
        const dy = targetPosition.y - robotPosition.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance > 0.1) {
            robotPosition.x += (dx / distance) * walkSpeed;
            robotPosition.y += (dy / distance) * walkSpeed;

            // Face direction of movement
            if (dx > 0 && !facingRight) {
                robot.rotation.y = 0;
                facingRight = true;
            } else if (dx < 0 && facingRight) {
                robot.rotation.y = Math.PI;
                facingRight = false;
            }

            // Walking animation (bob up and down, swing arms and legs)
            const walkCycle = Math.sin(time * 5);
            robot.position.y = robotPosition.y + Math.abs(walkCycle) * 0.1;

            // Swing arms
            if (robot.children[8]) { // left arm
                robot.children[8].rotation.x = walkCycle * 0.5;
            }
            if (robot.children[9]) { // right arm
                robot.children[9].rotation.x = -walkCycle * 0.5;
            }

            // Swing legs
            if (robot.children[10]) { // left leg
                robot.children[10].rotation.x = -walkCycle * 0.3;
            }
            if (robot.children[11]) { // right leg
                robot.children[11].rotation.x = walkCycle * 0.3;
            }
        } else {
            // Reached waypoint, get next one
            currentWaypointIndex = (currentWaypointIndex + 1) % waypoints.length;
            targetPosition = waypoints[currentWaypointIndex];

            // Idle animation when stopped
            robot.position.y = robotPosition.y + Math.sin(time * 2) * 0.05;
        }

        robot.position.x = robotPosition.x;

        // Antenna wobble
        if (robot.children[7]) { // antenna ball
            robot.children[7].position.y = 1.9 + Math.sin(time * 3) * 0.05;
        }

        // Heart pulse
        if (robot.children[12]) { // heart
            const scale = 1 + Math.sin(time * 2) * 0.1;
            robot.children[12].scale.set(scale, scale, scale);
        }

        renderer.render(scene, camera);
    }

    // Start animation
    animate();

    // Handle window resize
    window.addEventListener('resize', () => {
        const newWidth = window.innerWidth;
        const newHeight = window.innerHeight;

        camera.left = -newWidth / 300;
        camera.right = newWidth / 300;
        camera.top = newHeight / 300;
        camera.bottom = -newHeight / 300;
        camera.updateProjectionMatrix();

        renderer.setSize(newWidth, newHeight);
        generateWaypoints();
    });

    // Function to load custom GLB/GLTF model (call this when model is ready)
    window.loadRobotModel = function (modelPath) {
        const loader = new THREE.GLTFLoader();

        loader.load(
            modelPath,
            function (gltf) {
                scene.remove(robot);
                robot = gltf.scene;
                robot.scale.set(0.5, 0.5, 0.5);
                scene.add(robot);
                console.log('✅ Custom 3D robot model loaded!');
            },
            undefined,
            function (error) {
                console.error('❌ Error loading robot model:', error);
            }
        );
    };

    console.log('🤖 Cute pastel robot is walking around! Use loadRobotModel("path/to/model.glb") to load custom model.');
})();
