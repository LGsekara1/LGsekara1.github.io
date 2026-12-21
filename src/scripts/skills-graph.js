(() => {
    const graph = document.getElementById('skillsGraph');
    if (!graph) return;

    const projects = {
        grip: ['GRIP', 'grip-project.html'],
        robotnik: ['Robotnik repository', 'https://github.com/LGsekara1/Robotnik'],
        rf: ['RF Power Detector', 'rf-power-detector.html'],
        rfReport: ['RF detector design report', 'https://github.com/LGsekara1/Multi-channel-RF-level-detector/blob/main/docs/Multilevel_RF_Power_Detector_Final_report%20%281%29.pdf'],
        radio: ['27 MHz AM Transceiver', 'am-transceiver-project.html'],
        stereo: ['Stereo accelerator', 'hw-accelerator-project.html'],
        rtl: ['Stereo accelerator repository', 'https://github.com/Chippy1520/niosv-stereo-block-matching-accelerator'],
        gp7: ['Yaskawa GP7 simulation', 'https://github.com/LGsekara1/YASCAWA_GP7_sim'],
        matrix: ['FPGA matrix multiplier', 'https://github.com/LGsekara1/Matrix_Multiplier'],
        divider: ['FPGA integer divider', 'https://github.com/LGsekara1/Integer_divider'],
        pid: ['PID tuning experiment', 'https://github.com/LGsekara1/Gune-RLAgent-for-PID'],
        vision: ['GRIP vision repository', 'https://github.com/LGsekara1/Glove_Rejection_and_Inspection_Process_-GRIP-'],
        predictor: ['Department Predictor', 'https://github.com/LGsekara1/Department-predictor'],
        grades: ['CGPA generator', 'https://github.com/LGsekara1/CGPA-gen'],
        routes: ['Traceroute Visualizer', 'https://github.com/LGsekara1/TraceRoute_Visualizer'],
        automation: ['EmailAutomation', 'https://github.com/LGsekara1/EmailAutomation'],
        linkedin: ['LinkedIn profile', 'https://www.linkedin.com/in/lakindu-gunasekara-552a94264/'],
    };

    const topics = {
        robotics: {
            label: 'Robotics', color: '#0f766e', point: [-.66, -.64, .18],
            skills: [
                ['SCARA kinematics', 'Forward and inverse kinematics for the five-bar pick-and-place arm.', projects.grip],
                ['ROS 2', 'Node-based coordination for a simulated six-axis pick-and-place cell.', projects.gp7],
                ['Gazebo & RViz', 'Robot simulation and coordinate-frame inspection for the GP7 arm.', projects.gp7],
                ['Trajectory planning', 'Synchronized S-curve joint motion for the GP7 pick-and-place sequence.', projects.gp7],
                ['Mobile navigation', 'Line and wall following with IR and time-of-flight sensor feedback.', projects.robotnik],
                ['Sensor fusion', 'Learning topic for combining observations from multiple sensors.'],
            ],
        },
        control: {
            label: 'Control Systems', color: '#4338ca', point: [.01, -.7, -.29],
            skills: [
                ['PID control', 'Step-response testing and tuning in the GRIP commissioning dashboard.', projects.grip],
                ['ODrive & BLDC', 'Cascaded motor loops and feedback from absolute joint encoders.', projects.grip],
                ['DC motor modeling', 'A simulated motor plant for evaluating closed-loop PID behavior.', projects.pid],
                ['PPO tuning', 'A reinforcement-learning experiment for PID tuning on the simulated plant.', projects.pid],
                ['MATLAB & Simulink', 'Modeling and simulation coursework through MathWorks Onramp.', projects.linkedin],
                ['Motion profiling', 'Trapezoidal motion profiles for the SCARA prototype.', projects.grip],
            ],
        },
        mechanical: {
            label: 'Mechanical CAD', color: '#9a5412', point: [.66, -.64, -.02],
            skills: [
                ['Fusion360', 'CAD models.', projects.gp7],
                ['Five-bar linkages', 'A closed-chain mechanism for fast planar positioning.', projects.grip],
                ['3D printing', 'Fabricated prototype joints for the GRIP mechanism.', projects.linkedin],
                ['Pneumatic actuation', 'A vacuum end effector for gripping gloves on the prototype.', projects.grip],
                ['Enclosure CAD', 'A custom enclosure integrating the RF detector board and LED display.', projects.rf],
            ],
        },
        embedded: {
            label: 'Embedded Systems', color: '#0369a1', point: [-.69, -.03, -.22],
            skills: [
                ['STM32H7', 'Supervisory control for the GRIP robot and its peripherals.', projects.grip],
                ['Arduino Mega', 'Integrated the Robotnik sensors and actuators on an Arduino Mega 2560.', projects.robotnik],
                ['UART, SPI & CAN', 'Communication interfaces on the robot controller and encoder boards.', projects.grip],
                ['QSPI storage', 'External flash used for redundant data storage on GRIP.', projects.linkedin],
                ['Watchdogs', 'Fault monitoring for the motion controller and motor drives.', projects.grip],
                ['Embedded architecture', 'Coursework in embedded hardware and software architecture.', projects.linkedin],
            ],
        },
        pcb: {
            label: 'PCB Design', color: '#1d4ed8', point: [0, .01, .44],
            skills: [
                ['Altium Designer', 'Schematic capture and board layout for the RF detector.', projects.rf],
                ['Controller PCB Design', 'A custom board for the GRIP supervisory controller.', projects.grip],
                ['Encoder boards', 'Absolute SPI encoder interfaces for joint feedback.', projects.grip],
                ['RF PCB Design', 'Controlled-impedance microstrip for the two RF receiver paths.', projects.rf],
                ['PCB stack-up', 'Four-layer layout with a dedicated RF reference plane.', projects.rf],
                ['Power distribution', 'Separate logic and motor power supplies for GRIP.', projects.grip],
            ],
        },
        hardware: {
            label: 'Hardware Acceleration', color: '#6d28d9', point: [.66, -.03, .2],
            skills: [
                ['FPGA & SystemVerilog', 'Pipelined datapaths and control logic for a DE2-115 accelerator.', projects.stereo],
                ['Nios V & Avalon', 'Soft-core control and memory-mapped integration of the accelerator.', projects.rtl],
                ['Stereo SAD', 'Block matching based on sums of absolute differences to estimate disparity.', projects.stereo],
                ['SDRAM streaming', 'Frame buffering and parallel SAD strips for the stereo datapath.', projects.rtl],
                ['Systolic arrays', 'Compared systolic and distributed MAC architectures for matrix multiplication.', projects.matrix],
                ['Integer arithmetic', 'Benchmarked signed divider architectures for cycles, timing, and resources.', projects.divider],
                ['RTL verification', 'Simulation checks for controller behavior and streaming results.', projects.rtl],
            ],
        },
        analog: {
            label: 'Analog Electronics', color: '#92400e', point: [-.65, .65, .2],
            skills: [
                ['RF filters', 'Band-pass filtering for the 433 MHz and 915 MHz channels.', projects.rf],
                ['Low-noise amplifiers', 'Band-specific gain stages ahead of the detector.', projects.rf],
                ['Log detection', 'LT5534-based relative RF power indication.', projects.rf],
                ['Impedance matching', 'RF matching and controlled-impedance design.', projects.rf],
                ['AM modulation', 'Analog transmit and receive chains for a 27 MHz link.', projects.radio],
                ['Envelope detection', 'Audio recovery from the received AM signal.', projects.radio],
                ['Circuit simulation', 'RF and analog design work with ADS and LTspice.', projects.rfReport],
            ],
        },
        vision: {
            label: 'Computer Vision', color: '#0f6c63', point: [-.01, .69, -.23],
            skills: [
                ['YOLO detection', 'A YOLO11n prototype for detecting glove orientation on a conveyor.', projects.vision],
                ['Dataset preparation', 'Dataset preparation and augmentation for glove image tasks.', projects.vision],
                ['Keypoint estimation', 'Glove landmark prediction for the inspection pipeline.', projects.vision],
                ['Visual inspection', 'Camera-based inspection with low-confidence samples routed for review.', projects.vision],
                ['Edge inference', 'A prototype vision pipeline targeting Jetson Orin Nano.', projects.vision],
                ['Stereo depth', 'Disparity estimation from stereo image pairs on FPGA.', projects.stereo],
            ],
        },
        software: {
            label: 'Software & Data', color: '#a21caf', point: [.69, .63, -.1],
            skills: [
                ['Python data tools', 'A Python workflow for calculating semester and cumulative GPAs.', projects.grades],
                ['Flask applications', 'A Flask backend serving the Department Predictor model.', projects.predictor],
                ['Neural networks', 'An experimental feedforward model trained on historical GPA data.', projects.predictor],
                ['PySide6 & PyQtGraph', 'A desktop dashboard for commissioning and live GRIP telemetry.', projects.grip],
                ['Map visualization', 'Mapped the approximate geographic locations of traceroute hops.', projects.routes],
                ['RSS automation', 'Aggregated RSS feeds into structured email summaries.', projects.automation],
            ],
        },
    };

    const topicKeywords = {
        robotics: /\b(robot(?:s|ic|ics)?|scara|ros\s*2|gazebo|kinematics|pick.and.place)\b/g,
        control: /\b(pid|odrive|trajectory|feedback control|motor control|simulink|reinforcement learning)\b/g,
        mechanical: /\b(cad|solidworks|fusion 360|enclosure|3d print(?:ing|ed)?|mechanical|linkage|pneumatic)\b/g,
        embedded: /\b(embedded|microcontroller|stm32\w*|arduino|esp32|esp.now|firmware|qspi|uart)\b/g,
        pcb: /\b(pcb|altium|kicad|stack.up|circuit board|layout|schematic capture)\b/g,
        hardware: /\b(fpga|verilog|systemverilog|nios\s*v|accelerat\w*|avalon|rtl|systolic|integer (?:multiplier|divider))\b/g,
        analog: /\b(analog|rf|radio|antenna|transmitter|receiver|transceiver|mhz|am modulation|impedance)\b/g,
        vision: /\b(computer vision|machine vision|yolo\w*|object detection|image processing|stereo depth|camera|inference)\b/g,
        software: /\b(software|python|flask|javascript|typescript|html|jupyter notebook|dashboard|data|web app|database|api|rss|traceroute|neural network)\b/g,
    };
    const corePositions = Object.values(topics).map(topic => topic.point);
    const topicColors = Object.values(topics).map(topic => topic.color);

    function inferTopic(title, description, tags = [], language = '') {
        let best = null;
        let bestScore = 0;
        const tagText = tags.join(' ').replace(/[-_]/g, ' ').toLowerCase();
        for (const [name, pattern] of Object.entries(topicKeywords)) {
            const titleHits = new Set(title.toLowerCase().match(pattern));
            const descriptionHits = new Set(description.toLowerCase().match(pattern));
            const tagHits = new Set(tagText.match(pattern));
            const languageHits = new Set(language.toLowerCase().match(pattern));
            const score = titleHits.size * 3 + tagHits.size * 2 + descriptionHits.size + languageHits.size;
            if (score > bestScore) {
                best = topics[name];
                bestScore = score;
            }
        }
        return best;
    }

    const projectTopics = new Map();
    function addProject({ title, description, link, requested, tags, language }) {
        let group = requested
            ? Object.entries(topics).find(([id, topic]) => [id, topic.label.toLowerCase()].includes(requested.toLowerCase()))?.[1]
            : inferTopic(title, description, tags, language);
        if (!group) {
            const label = requested || title;
            const key = label.toLowerCase();
            if (!projectTopics.has(key)) {
                projectTopics.set(key, { label, color: topicColors[projectTopics.size % topicColors.length], skills: [] });
            }
            group = projectTopics.get(key);
        }
        (group.projects ??= []).push([title, description, link]);
    }

    function githubRepo(url) {
        const match = url.match(/^https:\/\/github\.com\/([^/]+\/[^/?#]+)/i);
        return match?.[1].toLowerCase().replace(/\.git$/, '');
    }

    const listedRepos = new Set(Object.values(projects).map(([, url]) => githubRepo(url)));
    document.querySelectorAll('#projects .project').forEach((card) => {
        const title = card.querySelector('h3')?.textContent.trim();
        const link = card.querySelector('a.project-btn[href]');
        if (!title || !link) return;

        const repos = card.dataset.githubRepo?.trim().toLowerCase() || githubRepo(link.href);
        repos?.split(/\s+/).forEach(repo => listedRepos.add(repo));
        addProject({
            title,
            description: card.querySelector('p')?.textContent.trim().replace(/\s+/g, ' ') || 'Featured portfolio project.',
            link: ['project', link.getAttribute('href')],
            requested: card.dataset.graphTopic?.trim(),
        });
    });

    const repositoryTopics = new Map([
        ['portfolio', 'software'],
    ]);
    const repositories = JSON.parse(document.getElementById('github-projects')?.textContent || '[]');
    repositories.forEach((repo) => {
        if (listedRepos.has(githubRepo(repo.url))) return;
        const title = repo.name.replace(/[-_]+/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2').trim();
        addProject({
            title,
            description: repo.description || 'Public GitHub project.',
            link: ['repository', repo.url],
            requested: repositoryTopics.get(repo.name.toLowerCase()),
            tags: repo.topics,
            language: repo.language,
        });
    });

    const allTopics = [...Object.values(topics), ...projectTopics.values()];
    const topicsPerPage = corePositions.length;
    const skillsPerPage = 8;
    const groupEntries = group => [...(group.projects ?? []), ...group.skills];
    const stage = graph.querySelector('.skills-graph-stage');
    const canvas = stage.querySelector('canvas');
    const context = canvas.getContext('2d');
    const back = graph.querySelector('.skills-graph-back');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const status = graph.querySelector('[role="status"]');
    const source = graph.querySelector('.skills-graph-source');
    const pagination = graph.querySelector('.skills-graph-pagination');
    const pageLabel = pagination.querySelector('[role="status"]');
    const [previousPage, nextPage] = pagination.querySelectorAll('button');
    const bridges = [
        ['robotics', 'control'], ['robotics', 'mechanical'], ['robotics', 'embedded'],
        ['control', 'embedded'], ['control', 'software'], ['embedded', 'pcb'], ['embedded', 'hardware'],
        ['pcb', 'analog'], ['hardware', 'vision'], ['robotics', 'vision'], ['vision', 'software'],
    ];
    const origin = [0, 0, 0];
    const fullTurn = 2 * Math.PI;
    const starfield = Array.from({ length: 126 }, (_, index) => {
        const distance = .10 + .9 * Math.sqrt((index + .5) / 126);
        const angle = index % 3 * fullTurn / 3 + distance * 5.2 + .48 * Math.sin(index * 12.99);
        const point = [distance * Math.cos(angle), distance * Math.sin(angle) * .86, -.8 + .45 * Math.sin(index * 4.77)];
        return { point, size: index % 13 === 0 ? 1.6 : .55 + index % 5 * .14 };
    });
    let overviewCamera = [0, 0];
    let overviewPage = 0;
    let skillPage = 0;
    let activeTopic = null;
    let activeNode = null;
    let camera = [0, 0];
    let gesture = null;
    let suppressClick = false;
    let nodes = [];
    let edges = [];
    let tracks = [];
    let frame = 0;
    let visible = false;
    let hovered = false;
    let motionTime = 0;
    let lastMotionFrame = null;

    function project(point, width, height, view) {
        const [x, y, z] = point;
        const [sinYaw, cosYaw, sinPitch, cosPitch, lift] = view;
        const horizontal = x * cosYaw + z * sinYaw;
        const turnedDepth = z * cosYaw - x * sinYaw;
        const vertical = y * cosPitch - turnedDepth * sinPitch;
        const depth = y * sinPitch + turnedDepth * cosPitch;
        const scale = 4.1 / (4.1 - depth);
        return [width * (.5 + horizontal * .46 * scale), height * (.5 + vertical * .47 * scale + lift), depth, scale];
    }

    function orbitPoint(track, angle) {
        const [x, y, z] = track.center;
        const across = track.radius * Math.cos(angle);
        const rise = track.radius * Math.sin(angle);
        return [
            x + across * track.cosHeading - rise * track.cosTilt * track.sinHeading,
            y + across * track.sinHeading + rise * track.cosTilt * track.cosHeading,
            z + rise * track.sinTilt,
        ];
    }

    function addTrack(center, radius, heading, tilt, color) {
        const track = {
            center, radius, color,
            sinHeading: Math.sin(heading), cosHeading: Math.cos(heading),
            sinTilt: Math.sin(tilt), cosTilt: Math.cos(tilt),
        };
        track.points = Array.from({ length: 48 }, (_, index) => orbitPoint(track, fullTurn * index / 48));
        tracks.push(track);
        return track;
    }

    function drawSky(width, height, view) {
        context.fillStyle = '#758bbd';
        starfield.forEach(({ point, size }) => {
            const [x, y, depth, scale] = project(point, width, height, view);
            const fade = Math.max(0, Math.min(1, x / (.12 * width), (width - x) / (.12 * width), y / (.12 * height), (height - y) / (.12 * height)));
            context.globalAlpha = fade * Math.max(.1, .32 + depth * .12);
            context.beginPath();
            context.arc(x, y, size * scale, 0, fullTurn);
            context.fill();
        });

        context.lineWidth = 1;
        tracks.forEach(({ points, color, radius }) => {
            context.strokeStyle = color;
            context.globalAlpha = radius > .22 ? .28 : .20;
            context.beginPath();
            points.forEach((point, index) => {
                const [x, y] = project(point, width, height, view);
                if (index === 0) context.moveTo(x, y);
                else context.lineTo(x, y);
            });
            context.closePath();
            context.stroke();
        });
    }

    function draw(timestamp) {
        frame = 0;
        const floating = !reducedMotion.matches && visible && !document.hidden && !activeTopic
            && !hovered && !gesture && !stage.contains(document.activeElement);
        if (floating && lastMotionFrame !== null) motionTime += Math.min(timestamp - lastMotionFrame, 50) / 1000;
        lastMotionFrame = floating ? timestamp : null;

        const time = activeTopic ? 0 : motionTime;
        const yaw = camera[0] + .47 * Math.sin(time * .38);
        const pitch = camera[1] + .20 * Math.sin(time * .49);
        const view = [Math.sin(yaw), Math.cos(yaw), Math.sin(pitch), Math.cos(pitch), .022 * Math.sin(time * 1.1)];
        const { clientWidth: width, clientHeight: height } = stage;
        const dpr = window.devicePixelRatio || 1;
        const pixelWidth = Math.round(width * dpr);
        const pixelHeight = Math.round(height * dpr);
        if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
        if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
        if (context) {
            context.setTransform(dpr, 0, 0, dpr, 0, 0);
            context.clearRect(0, 0, width, height);
        }

        const positions = new Map();
        nodes.forEach(({ element, point, orbit }) => {
            const worldPoint = orbit ? orbitPoint(orbit.track, orbit.phase + time * orbit.speed) : point;
            const [x, y, depth, scale] = project(worldPoint, width, height, view);
            const nodeScale = Math.max(.82, Math.min(1.17, scale));
            const paddingX = element.offsetWidth * nodeScale / 2 + 2;
            const paddingY = element.offsetHeight * nodeScale / 2 + 2;
            positions.set(point, [
                Math.max(paddingX, Math.min(width - paddingX, x)),
                Math.max(paddingY, Math.min(height - paddingY, y)),
                depth,
                nodeScale,
            ]);
        });
        nodes.forEach(({ element, point, type }) => {
            const [x, y, depth, scale] = positions.get(point);
            element.style.setProperty('--node-x', `${x}px`);
            element.style.setProperty('--node-y', `${y}px`);
            element.style.setProperty('--depth-scale', scale);
            element.style.setProperty('--node-depth', Math.max(.62, Math.min(1, .84 + depth * .18)));
            element.style.setProperty('--depth-layer', (type === 'is-dot' ? 40 : 100) + Math.round(depth * 22));
        });

        if (context) {
            drawSky(width, height, view);
            context.setLineDash(activeTopic ? [] : [2, 5]);
            edges.forEach(({ from, to, color, overviewBridge }) => {
                const [x1, y1, z1] = positions.get(from);
                const [x2, y2, z2] = positions.get(to);
                context.beginPath();
                context.strokeStyle = color;
                context.globalAlpha = to === activeNode ? .82 : Math.max(.11, (overviewBridge ? .17 : .34) + (z1 + z2) * .08);
                context.moveTo(x1, y1);
                context.lineTo(x2, y2);
                context.stroke();
            });
            context.setLineDash([]);
        }
        if (floating) scheduleDraw();
    }

    function scheduleDraw() {
        if (!frame) frame = requestAnimationFrame(draw);
    }

    function beginView(group) {
        nodes = [];
        edges = [];
        tracks = [];
        activeTopic = group;
        activeNode = null;
        stage.replaceChildren(canvas);
        stage.setAttribute('aria-label', group ? `3D graph of ${group.label} skills` : '3D skill topics and connections');
        graph.classList.toggle('has-topic', Boolean(group));
        back.hidden = !group;
    }

    function setDetails(text, project) {
        status.textContent = text;
        source.hidden = !project;
        if (project) {
            const [label, url] = project;
            source.href = url;
            source.textContent = `View ${label}`;
        }
    }

    function updatePagination(page, total, label) {
        pagination.hidden = total < 2;
        pageLabel.textContent = total < 2 ? '' : `${label} ${page + 1} / ${total}`;
        previousPage.disabled = page === 0;
        nextPage.disabled = page >= total - 1;
    }

    function makeNode(group, point, label, type, orbit = null) {
        const element = document.createElement(type === 'is-center' ? 'span' : 'button');
        element.className = `skills-graph-node ${type}`;
        element.style.setProperty('--node-color', group.color);
        if (type === 'is-center') {
            element.setAttribute('aria-hidden', 'true');
        } else {
            element.type = 'button';
            if (type === 'is-dot') {
                element.tabIndex = -1;
                element.title = label;
                element.setAttribute('aria-label', label);
            } else {
                element.textContent = label;
            }
        }
        nodes.push({ element, point, type, orbit });
        stage.append(element);
        return element;
    }

    function showOverview(returnFocus = null) {
        beginView(null);
        camera = [...overviewCamera];
        setDetails('');
        let target = null;

        const visibleTopics = allTopics.slice(overviewPage * topicsPerPage, (overviewPage + 1) * topicsPerPage);
        updatePagination(overviewPage, Math.ceil(allTopics.length / topicsPerPage), 'Topics');
        visibleTopics.forEach((group, groupIndex) => {
            const location = group.point ?? (visibleTopics.length === 1 ? origin : corePositions[groupIndex]);
            const hub = makeNode(group, location, group.label, 'is-hub');
            hub.addEventListener('click', () => showTopic(group));
            if (group === returnFocus) target = hub;

            const heading = Math.sin(groupIndex * 1.6) * .46;
            const tilt = .68 + groupIndex % 3 * .20;
            const rings = [
                addTrack(location, .17, heading, tilt, group.color),
                addTrack(location, .29, heading + .24, tilt + .11, group.color),
            ];
            const entries = groupEntries(group);
            entries.forEach(([label], index) => {
                const track = rings[index % 2];
                const phase = fullTurn * index / entries.length + groupIndex * .61;
                const speed = index % 2 ? .11 : .18;
                makeNode(group, orbitPoint(track, phase), label, 'is-dot', { track, phase, speed })
                    .addEventListener('click', () => showTopic(group, index));
            });
        });
        if (overviewPage === 0) {
            bridges.forEach(([from, to]) => edges.push({ from: topics[from].point, to: topics[to].point, color: '#7294bf', overviewBridge: true }));
        }
        scheduleDraw();
        target?.focus({ preventScroll: true });
    }

    function showTopic(group, initial = -1, page = Math.floor(Math.max(initial, 0) / skillsPerPage)) {
        if (!activeTopic) overviewCamera = [...camera];
        beginView(group);
        camera = [0, 0];
        const entries = groupEntries(group);
        skillPage = page;
        const first = page * skillsPerPage;
        const visibleSkills = entries.slice(first, first + skillsPerPage);
        const rowCount = Math.ceil(visibleSkills.length / 2);
        updatePagination(page, Math.ceil(entries.length / skillsPerPage), 'Skills');
        makeNode(group, origin, '', 'is-center');
        addTrack(origin, .36, -.34, .80, group.color);
        addTrack(origin, .67, .24, .95, group.color);

        const skills = visibleSkills.map(([label], index) => {
            const y = rowCount > 1 ? -.74 + Math.floor(index / 2) * 1.48 / (rowCount - 1) : 0;
            const point = [index % 2 ? .58 : -.58, y, index % 2 ? .31 : -.2];
            edges.push({ from: origin, to: point, color: group.color });
            return makeNode(group, point, label, 'is-skill');
        });

        function select(index) {
            activeNode = index < 0 ? null : edges[index].to;
            skills.forEach((node, position) => node.setAttribute('aria-pressed', String(position === index)));
            if (index < 0) {
                setDetails(`${group.label} · Select a skill to see the project behind it.`);
            } else {
                const [label, description, project] = visibleSkills[index];
                setDetails(`${label} · ${description}`, project);
            }
            scheduleDraw();
        }

        skills.forEach((element, index) => element.addEventListener('click', () => select(index)));
        const visibleIndex = initial < 0 ? -1 : initial - first;
        select(visibleIndex);
        skills[Math.max(visibleIndex, 0)].focus({ preventScroll: true });
    }

    function changePage(offset) {
        if (activeTopic) {
            showTopic(activeTopic, -1, skillPage + offset);
        } else {
            overviewPage += offset;
            showOverview();
            stage.querySelector('.is-hub')?.focus({ preventScroll: true });
        }
    }

    previousPage.addEventListener('click', () => changePage(-1));
    nextPage.addEventListener('click', () => changePage(1));

    function rotate(deltaX, deltaY) {
        camera[0] += deltaX;
        camera[1] = Math.max(-1.2, Math.min(1.2, camera[1] + deltaY));
        scheduleDraw();
    }

    stage.addEventListener('pointerenter', (event) => {
        if (event.pointerType !== 'touch') hovered = true;
        scheduleDraw();
    });
    stage.addEventListener('pointerleave', (event) => {
        if (event.pointerType !== 'touch') hovered = false;
        scheduleDraw();
    });
    stage.addEventListener('focusin', scheduleDraw);
    stage.addEventListener('focusout', scheduleDraw);

    stage.addEventListener('pointerdown', (event) => {
        if (event.button !== 0 || !event.isPrimary) return;
        suppressClick = false;
        gesture = { id: event.pointerId, x: event.clientX, y: event.clientY, dragging: false };
        scheduleDraw();
    });

    stage.addEventListener('pointermove', (event) => {
        if (gesture?.id !== event.pointerId) return;
        const x = event.clientX - gesture.x;
        const y = event.clientY - gesture.y;
        if (!gesture.dragging) {
            if (Math.hypot(x, y) < 6) return;
            gesture.dragging = true;
            suppressClick = true;
            stage.setPointerCapture(event.pointerId);
            stage.classList.add('is-dragging');
        }
        rotate(x * .012, y * .012);
        gesture.x = event.clientX;
        gesture.y = event.clientY;
    });

    function finishGesture(event) {
        if (gesture?.id !== event.pointerId) return;
        gesture = null;
        stage.classList.remove('is-dragging');
        scheduleDraw();
    }

    stage.addEventListener('pointerup', finishGesture);
    stage.addEventListener('pointercancel', finishGesture);
    stage.addEventListener('lostpointercapture', finishGesture);
    stage.addEventListener('click', (event) => {
        if (suppressClick && event.detail) event.stopImmediatePropagation();
    }, { capture: true });

    const arrowRotation = { ArrowLeft: [-.18, 0], ArrowRight: [.18, 0], ArrowUp: [0, -.18], ArrowDown: [0, .18] };
    stage.addEventListener('keydown', (event) => {
        if (!Object.hasOwn(arrowRotation, event.key)) return;
        event.preventDefault();
        rotate(...arrowRotation[event.key]);
    });

    back.addEventListener('click', () => showOverview(activeTopic));
    reducedMotion.addEventListener('change', scheduleDraw);
    document.addEventListener('visibilitychange', scheduleDraw);
    graph.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && activeTopic) showOverview(activeTopic);
    });

    graph.hidden = false;
    showOverview();
    new ResizeObserver(scheduleDraw).observe(stage);
    new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        scheduleDraw();
    }).observe(stage);
})();
