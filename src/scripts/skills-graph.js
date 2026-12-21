(() => {
    const graph = document.getElementById('skillsGraph');
    if (!graph) return;

    const projects = {
        grip: ['GRIP', 'grip-project.html'],
        robotnik: ['Robotnik repository', 'https://github.com/LGsekara1/Robotnik'],
        rf: ['RF Power Detector', 'rf-power-detector.html'],
        rfReport: [
            'RF detector design report',
            'https://github.com/LGsekara1/Multi-channel-RF-level-detector/blob/main/docs/Multilevel_RF_Power_Detector_Final_report%20%281%29.pdf',
        ],
        radio: ['27 MHz AM Transceiver', 'am-transceiver-project.html'],
        stereo: ['Stereo accelerator', 'hw-accelerator-project.html'],
        rtl: [
            'Stereo accelerator repository',
            'https://github.com/Chippy1520/niosv-stereo-block-matching-accelerator',
        ],
        gp7: ['Yaskawa GP7 simulation', 'https://github.com/LGsekara1/YASCAWA_GP7_sim'],
        matrix: ['FPGA matrix multiplier', 'https://github.com/LGsekara1/Matrix_Multiplier'],
        divider: ['FPGA integer divider', 'https://github.com/LGsekara1/Integer_divider'],
        pid: ['PID tuning experiment', 'https://github.com/LGsekara1/Gune-RLAgent-for-PID'],
        vision: [
            'GRIP vision repository',
            'https://github.com/LGsekara1/Glove_Rejection_and_Inspection_Process_-GRIP-',
        ],
        predictor: ['Department Predictor', 'https://github.com/LGsekara1/Department-predictor'],
        grades: ['CGPA generator', 'https://github.com/LGsekara1/CGPA-gen'],
        routes: ['Traceroute Visualizer', 'https://github.com/LGsekara1/TraceRoute_Visualizer'],
        automation: ['EmailAutomation', 'https://github.com/LGsekara1/EmailAutomation'],
        linkedin: ['LinkedIn profile', 'https://www.linkedin.com/in/lakindu-gunasekara-552a94264/'],
    };

    const topics = {
        robotics: {
            label: 'Robotics',
            color: '#0f766e',
            skills: [
                [
                    'SCARA kinematics',
                    'Forward and inverse kinematics for the five-bar pick-and-place arm.',
                    projects.grip,
                ],
                [
                    'ROS 2',
                    'Node-based coordination for a simulated six-axis pick-and-place cell.',
                    projects.gp7,
                ],
                [
                    'Gazebo & RViz',
                    'Robot simulation and coordinate-frame inspection for the GP7 arm.',
                    projects.gp7,
                ],
                [
                    'Trajectory planning',
                    'Synchronized S-curve joint motion for the GP7 pick-and-place sequence.',
                    projects.gp7,
                ],
                [
                    'Mobile navigation',
                    'Line and wall following with IR and time-of-flight sensor feedback.',
                    projects.robotnik,
                ],
                ['Sensor fusion', 'Learning topic for combining observations from multiple sensors.'],
            ],
        },
        control: {
            label: 'Control Systems',
            color: '#4338ca',
            skills: [
                [
                    'PID control',
                    'Step-response testing and tuning in the GRIP commissioning dashboard.',
                    projects.grip,
                ],
                [
                    'ODrive & BLDC',
                    'Cascaded motor loops and feedback from absolute joint encoders.',
                    projects.grip,
                ],
                [
                    'DC motor modeling',
                    'A simulated motor plant for evaluating closed-loop PID behavior.',
                    projects.pid,
                ],
                [
                    'PPO tuning',
                    'A reinforcement-learning experiment for PID tuning on the simulated plant.',
                    projects.pid,
                ],
                [
                    'MATLAB & Simulink',
                    'Modeling and simulation coursework through MathWorks Onramp.',
                    projects.linkedin,
                ],
                ['Motion profiling', 'Trapezoidal motion profiles for the SCARA prototype.', projects.grip],
            ],
        },
        mechanical: {
            label: 'Mechanical CAD',
            color: '#9a5412',
            skills: [
                ['Fusion360', 'CAD models.', projects.gp7],
                ['Five-bar linkages', 'A closed-chain mechanism for fast planar positioning.', projects.grip],
                ['3D printing', 'Fabricated prototype joints for the GRIP mechanism.', projects.linkedin],
                [
                    'Pneumatic actuation',
                    'A vacuum end effector for gripping gloves on the prototype.',
                    projects.grip,
                ],
                [
                    'Enclosure CAD',
                    'A custom enclosure integrating the RF detector board and LED display.',
                    projects.rf,
                ],
            ],
        },
        embedded: {
            label: 'Embedded Systems',
            color: '#0369a1',
            skills: [
                ['STM32H7', 'Supervisory control for the GRIP robot and its peripherals.', projects.grip],
                [
                    'Arduino Mega',
                    'Integrated the Robotnik sensors and actuators on an Arduino Mega 2560.',
                    projects.robotnik,
                ],
                [
                    'UART, SPI & CAN',
                    'Communication interfaces on the robot controller and encoder boards.',
                    projects.grip,
                ],
                [
                    'QSPI storage',
                    'External flash used for redundant data storage on GRIP.',
                    projects.linkedin,
                ],
                ['Watchdogs', 'Fault monitoring for the motion controller and motor drives.', projects.grip],
                [
                    'Embedded architecture',
                    'Coursework in embedded hardware and software architecture.',
                    projects.linkedin,
                ],
            ],
        },
        pcb: {
            label: 'PCB Design',
            color: '#1d4ed8',
            skills: [
                ['Altium Designer', 'Schematic capture and board layout for the RF detector.', projects.rf],
                [
                    'Controller PCB Design',
                    'A custom board for the GRIP supervisory controller.',
                    projects.grip,
                ],
                ['Encoder boards', 'Absolute SPI encoder interfaces for joint feedback.', projects.grip],
                [
                    'RF PCB Design',
                    'Controlled-impedance microstrip for the two RF receiver paths.',
                    projects.rf,
                ],
                ['PCB stack-up', 'Four-layer layout with a dedicated RF reference plane.', projects.rf],
                ['Power distribution', 'Separate logic and motor power supplies for GRIP.', projects.grip],
            ],
        },
        hardware: {
            label: 'Hardware Acceleration',
            color: '#6d28d9',
            skills: [
                [
                    'FPGA & SystemVerilog',
                    'Pipelined datapaths and control logic for a DE2-115 accelerator.',
                    projects.stereo,
                ],
                [
                    'Nios V & Avalon',
                    'Soft-core control and memory-mapped integration of the accelerator.',
                    projects.rtl,
                ],
                [
                    'Stereo SAD',
                    'Block matching based on sums of absolute differences to estimate disparity.',
                    projects.stereo,
                ],
                [
                    'SDRAM streaming',
                    'Frame buffering and parallel SAD strips for the stereo datapath.',
                    projects.rtl,
                ],
                [
                    'Systolic arrays',
                    'Compared systolic and distributed MAC architectures for matrix multiplication.',
                    projects.matrix,
                ],
                [
                    'Integer arithmetic',
                    'Benchmarked signed divider architectures for cycles, timing, and resources.',
                    projects.divider,
                ],
                [
                    'RTL verification',
                    'Simulation checks for controller behavior and streaming results.',
                    projects.rtl,
                ],
            ],
        },
        analog: {
            label: 'Analog Electronics',
            color: '#92400e',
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
            label: 'Computer Vision',
            color: '#0f6c63',
            skills: [
                [
                    'YOLO detection',
                    'A YOLO11n prototype for detecting glove orientation on a conveyor.',
                    projects.vision,
                ],
                [
                    'Dataset preparation',
                    'Dataset preparation and augmentation for glove image tasks.',
                    projects.vision,
                ],
                [
                    'Keypoint estimation',
                    'Glove landmark prediction for the inspection pipeline.',
                    projects.vision,
                ],
                [
                    'Visual inspection',
                    'Camera-based inspection with low-confidence samples routed for review.',
                    projects.vision,
                ],
                [
                    'Edge inference',
                    'A prototype vision pipeline targeting Jetson Orin Nano.',
                    projects.vision,
                ],
                ['Stereo depth', 'Disparity estimation from stereo image pairs on FPGA.', projects.stereo],
            ],
        },
        software: {
            label: 'Software & Data',
            color: '#a21caf',
            skills: [
                [
                    'Python data tools',
                    'A Python workflow for calculating semester and cumulative GPAs.',
                    projects.grades,
                ],
                [
                    'Flask applications',
                    'A Flask backend serving the Department Predictor model.',
                    projects.predictor,
                ],
                [
                    'Neural networks',
                    'An experimental feedforward model trained on historical GPA data.',
                    projects.predictor,
                ],
                [
                    'PySide6 & PyQtGraph',
                    'A desktop dashboard for commissioning and live GRIP telemetry.',
                    projects.grip,
                ],
                [
                    'Map visualization',
                    'Mapped the approximate geographic locations of traceroute hops.',
                    projects.routes,
                ],
                [
                    'RSS automation',
                    'Aggregated RSS feeds into structured email summaries.',
                    projects.automation,
                ],
            ],
        },
    };

    const topicKeywords = {
        robotics: /\b(robot(?:s|ic|ics)?|scara|ros\s*2|gazebo|kinematics|pick.and.place)\b/g,
        control:
            /\b(pid|odrive|trajectory|feedback control|motor control|simulink|reinforcement learning)\b/g,
        mechanical:
            /\b(cad|solidworks|fusion 360|enclosure|3d print(?:ing|ed)?|mechanical|linkage|pneumatic)\b/g,
        embedded: /\b(embedded|microcontroller|stm32\w*|arduino|esp32|esp.now|firmware|qspi|uart)\b/g,
        pcb: /\b(pcb|altium|kicad|stack.up|circuit board|layout|schematic capture)\b/g,
        hardware:
            /\b(fpga|verilog|systemverilog|nios\s*v|accelerat\w*|avalon|rtl|systolic|integer (?:multiplier|divider))\b/g,
        analog: /\b(analog|rf|radio|antenna|transmitter|receiver|transceiver|mhz|am modulation|impedance)\b/g,
        vision: /\b(computer vision|machine vision|yolo\w*|object detection|image processing|stereo depth|camera|inference)\b/g,
        software:
            /\b(software|python|flask|javascript|typescript|html|jupyter notebook|dashboard|data|web app|database|api|rss|traceroute|neural network)\b/g,
    };
    const topicColors = Object.values(topics).map((topic) => topic.color);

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
            ? Object.entries(topics).find(([id, topic]) =>
                  [id, topic.label.toLowerCase()].includes(requested.toLowerCase()),
              )?.[1]
            : inferTopic(title, description, tags, language);
        if (!group) {
            const label = requested || title;
            const key = label.toLowerCase();
            if (!projectTopics.has(key)) {
                projectTopics.set(key, {
                    label,
                    color: topicColors[projectTopics.size % topicColors.length],
                    skills: [],
                });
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
        repos?.split(/\s+/).forEach((repo) => listedRepos.add(repo));
        addProject({
            title,
            description:
                card.querySelector('p')?.textContent.trim().replace(/\s+/g, ' ') ||
                'Featured portfolio project.',
            link: ['project', link.getAttribute('href')],
            requested: card.dataset.graphTopic?.trim(),
        });
    });

    const repositoryTopics = new Map([['portfolio', 'software']]);
    const repositories = JSON.parse(document.getElementById('github-projects')?.textContent || '[]');
    repositories.forEach((repo) => {
        if (listedRepos.has(githubRepo(repo.url))) return;
        const title = repo.name
            .replace(/[-_]+/g, ' ')
            .replace(/([a-z])([A-Z])/g, '$1 $2')
            .trim();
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

    const canvas = graph.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    const info = graph.querySelector('[role=status]');
    const search = graph.querySelector('input');
    const source = graph.querySelector('a');
    const expand = graph.querySelector('#expand');
    const nodes = [],
        edges = [],
        projectNodes = new Map();
    const colors = [
        '#42e4c5',
        '#b699ff',
        '#ffb25c',
        '#55caff',
        '#91e66f',
        '#ff739b',
        '#f9df61',
        '#698fff',
        '#ed92ff',
    ];
    function node(name, type, x, y, description = '') {
        const n = { name, type, x, y, description, vx: 0, vy: 0, links: new Set() };
        nodes.push(n);
        return n;
    }
    function connect(a, b) {
        if (!a || !b || a.links.has(b)) return;
        a.links.add(b);
        b.links.add(a);
        edges.push([a, b]);
    }

    const labels = {
        'grip-project.html': 'GRIP',
        'gp7-project.html': 'GP7',
        'robotnik-project.html': 'Robotnik',
        'rf-power-detector.html': 'RF Detector',
        'am-transceiver-project.html': 'AM Transceiver',
        'hw-accelerator-project.html': 'Stereo SAD',
        'digital-arithmetic.html': 'Digital Arithmetic',
        'firework-project.html': 'Firework Control',
        'ecg-monitor.html': 'ECG Monitor',
    };
    const pages = new Map();
    graph.ownerDocument.querySelectorAll('#projects .project').forEach((card) => {
        const page = card.querySelector('.project-btn').getAttribute('href');
        for (const repo of card.dataset.githubRepo.split(' ')) pages.set(repo.toLowerCase(), page);
    });
    function project(link, hub, title, description) {
        const [label, url] = link;
        const page =
            pages.get(githubRepo(url)) || (url === projects.rtl[1] ? 'hw-accelerator-project.html' : url);
        if (!projectNodes.has(page)) {
            const name = labels[page] || title || label;
            const n = node(name, 1, hub.x * 0.71 + 8, hub.y * 0.71 - 8);
            n.url = page;
            projectNodes.set(page, n);
        }
        const n = projectNodes.get(page);
        if (title) {
            n.title = title;
            n.description = description;
        }
        return n;
    }
    allTopics.forEach((group, i) => {
        const angle = (([5, 4, 6, 3, 2, 0, 1, 8, 7][i] ?? i + 0.5) * Math.PI * 2) / 9;
        const hub = node(group.label, 0, 290 * Math.cos(angle), 230 * Math.sin(angle));
        for (const [title, description, link] of group.projects ?? [])
            connect(hub, project(link, hub, title, description));
        group.skills.forEach(([name, description, link], j) => {
            const t = (j * 2 * Math.PI) / group.skills.length;
            const skill = node(
                name === 'Stereo SAD' ? 'SAD block matching' : name,
                2,
                hub.x + 65 * Math.cos(t),
                hub.y + 65 * Math.sin(t),
                description,
            );
            connect(hub, skill);
            if (link) {
                skill.url = link[1];
                if (link !== projects.linkedin) connect(skill, project(link, hub));
            }
        });
    });
    for (const [page, names] of [
        ['ecg-monitor.html', ['Altium Designer', 'PCB stack-up', 'Analog Electronics']],
        ['firework-project.html', ['PCB Design']],
        ['grip-project.html', ['Computer Vision']],
        ['hw-accelerator-project.html', ['Computer Vision']],
    ]) {
        for (const name of names)
            connect(
                nodes.find((n) => n.name === name),
                projectNodes.get(page),
            );
    }
    nodes
        .filter((n) => n.type === 0)
        .forEach((hub, i) => {
            hub.color = colors[i % colors.length];
            for (const skill of hub.links) if (skill.type === 2) skill.color = hub.color;
        });
    nodes.forEach((n, i) => {
        n.phase = i * 2.4;
        n.r = n.type === 2 ? 4 : 6 + Math.sqrt(n.links.size) * 1.65;
        if (n.type === 1) {
            n.band = [...new Set([...n.links].map((s) => s.color))];
            n.color = n.band[0];
        }
    });
    let w,
        h,
        cx,
        cy,
        zoom,
        focus,
        hover,
        drag,
        heat = 0,
        frame,
        time = 0,
        last = 0;
    const motion = graph.querySelector('#motion');
    let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    function physics() {
        for (let i = 0; i < nodes.length; i++) {
            const a = nodes[i];
            for (let j = i + 1; j < nodes.length; j++) {
                const b = nodes[j],
                    dx = b.x - a.x,
                    dy = b.y - a.y,
                    d = Math.hypot(dx, dy) || 1;
                const f = (340 / (d * d + 24) + Math.max(0, 38 - d) * 0.15) / d;
                a.vx -= dx * f;
                a.vy -= dy * f;
                b.vx += dx * f;
                b.vy += dy * f;
            }
        }
        for (const [a, b] of edges) {
            const dx = b.x - a.x,
                dy = b.y - a.y,
                d = Math.hypot(dx, dy) || 1;
            const f = ((d - (a.type === 0 ? 74 : 98)) * 0.026) / d;
            a.vx += dx * f;
            a.vy += dy * f;
            b.vx -= dx * f;
            b.vy -= dy * f;
        }
        for (const n of nodes) {
            n.vx = (n.vx - n.x * 0.002) * 0.77;
            n.vy = (n.vy - n.y * 0.0035) * 0.77;
            if (n !== drag?.n) {
                n.x += n.vx * heat;
                n.y += n.vy * heat;
            }
        }
    }
    function fit() {
        const xs = nodes.map((n) => n.x),
            ys = nodes.map((n) => n.y);
        const x = Math.min(...xs),
            y = Math.min(...ys),
            dx = Math.max(...xs) - x,
            dy = Math.max(...ys) - y;
        zoom = Math.max(0.15, Math.min((w - 52) / dx, (h - 62) / dy));
        cx = (w - dx * zoom) / 2 - x * zoom;
        cy = (h - dy * zoom) / 2 - y * zoom;
    }
    const X = (n) => n.x * zoom + cx + Math.sin(time * 0.62 + n.phase) * 5;
    const Y = (n) => n.y * zoom + cy + Math.cos(time * 0.48 + n.phase) * 5;
    function draw() {
        ctx.clearRect(0, 0, w, h);
        const active = hover || focus;
        const near = (n) => !active || n === active || active.links.has(n);
        let index = 0;
        for (const [a, b] of edges) {
            index++;
            const lit = active === a || active === b;
            const color = a.type === 1 ? b.color : a.type === 0 ? a.color : b.type === 0 ? b.color : a.color;
            ctx.strokeStyle = color + (lit ? 'ee' : active ? '15' : '60');
            ctx.lineWidth = lit ? 1.8 : 0.9;
            ctx.beginPath();
            ctx.moveTo(X(a), Y(a));
            ctx.lineTo(X(b), Y(b));
            ctx.stroke();
            if (lit || (!active && index % 4 === 0)) {
                const t = (time * 0.26 + index * 0.618) % 1;
                ctx.fillStyle = color;
                ctx.beginPath();
                ctx.arc(X(a) + (X(b) - X(a)) * t, Y(a) + (Y(b) - Y(a)) * t, lit ? 2.6 : 1.55, 0, Math.PI * 2);
                ctx.fill();
            }
        }
        const boxes = [];
        for (const n of nodes) {
            const r = Math.max(3, n.r * Math.sqrt(zoom));
            ctx.globalAlpha = near(n) ? 1 : 0.21;
            if (n.type === 0) {
                ctx.fillStyle = n.color + '24';
                ctx.beginPath();
                ctx.arc(X(n), Y(n), r + 6 + 3 * Math.sin(time * 1.6 + n.phase), 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.beginPath();
            ctx.arc(X(n), Y(n), r, 0, Math.PI * 2);
            ctx.fillStyle = n.band ? '#171c27' : n.color;
            ctx.fill();
            if (n.band)
                n.band.forEach((color, i) => {
                    const step = (2 * Math.PI) / n.band.length;
                    ctx.beginPath();
                    ctx.arc(X(n), Y(n), r, i * step, (i + 1) * step);
                    ctx.strokeStyle = color;
                    ctx.lineWidth = 3;
                    ctx.stroke();
                });
            if (n === active) {
                ctx.beginPath();
                ctx.arc(X(n), Y(n), r + 4, 0, Math.PI * 2);
                ctx.strokeStyle = '#fff';
                ctx.lineWidth = 2;
                ctx.stroke();
            }
            boxes.push([X(n) - r, Y(n) - r, X(n) + r, Y(n) + r]);
        }
        ctx.globalAlpha = 1;
        ctx.textAlign = 'center';
        ctx.lineWidth = 4;
        ctx.strokeStyle = '#171c27';
        const priority = (n) => (n === active ? -2 : active && near(n) ? -1 : n.type);
        for (const n of [...nodes].sort((a, b) => priority(a) - priority(b))) {
            if (
                X(n) < 0 ||
                X(n) > w ||
                Y(n) < 0 ||
                Y(n) > h ||
                !near(n) ||
                (!active && n.type === 2 && zoom < 0.86)
            )
                continue;
            ctx.font = n.type === 2 ? '12px system-ui' : '600 13px system-ui';
            const half = ctx.measureText(n.name).width / 2 + 4,
                x = Math.max(half, Math.min(w - half, X(n)));
            const r = Math.max(3, n.r * Math.sqrt(zoom));
            for (const y of [Y(n) + r + 15, Y(n) - r - 6]) {
                if (
                    n !== active &&
                    boxes.some(
                        ([l, t, right, b]) => x + half > l && x - half < right && y + 4 > t && y - 12 < b,
                    )
                )
                    continue;
                ctx.fillStyle = n.type === 0 ? n.color : n.type === 2 ? '#c3cce0' : '#f4f5ff';
                ctx.strokeText(n.name, x, y);
                ctx.fillText(n.name, x, y);
                boxes.push([x - half, y - 12, x + half, y + 4]);
                break;
            }
        }
    }

    const list = graph.querySelector('datalist');
    for (const n of nodes) list.append(new Option(n.name, n.name));
    function update() {
        const n = hover || focus;
        info.textContent = n
            ? n.name + ' \u00B7 ' + (n.description || [...n.links].map((a) => a.name).join(', '))
            : '\u25CF Fields\u2003\u25CE Projects\u2003\u2022 Skills / Select a node to explore connections';
        source.hidden = !focus?.url;
        if (focus?.url) {
            source.href = focus.url;
            source.textContent = focus.type === 1 ? 'View project' : 'Source';
        }
        draw();
    }
    let visible = true;
    function tick(now) {
        frame = null;
        if (playing && last) time += Math.min(50, now - last) / 1000;
        last = now;
        if (heat > 0.015) {
            physics();
            heat *= 0.96;
        }
        draw();
        if (visible && (playing || heat > 0.015)) frame = requestAnimationFrame(tick);
    }
    function animate() {
        motion.textContent = playing ? 'Pause' : 'Play';
        if (visible && !frame) {
            last = 0;
            frame = requestAnimationFrame(tick);
        }
    }
    motion.onclick = () => {
        playing = !playing;
        animate();
    };
    function resize() {
        w = canvas.clientWidth;
        h = canvas.clientHeight;
        const ratio = devicePixelRatio;
        canvas.width = w * ratio;
        canvas.height = h * ratio;
        ctx.scale(ratio, ratio);
        fit();
        update();
    }
    function hit(e) {
        return nodes.find(
            (n) => Math.hypot(X(n) - e.offsetX, Y(n) - e.offsetY) < Math.max(11, n.r * Math.sqrt(zoom) + 3),
        );
    }
    function scale(f, x = w / 2, y = h / 2) {
        const next = Math.min(6, Math.max(0.12, zoom * f));
        cx = x + ((cx - x) * next) / zoom;
        cy = y + ((cy - y) * next) / zoom;
        zoom = next;
        draw();
    }
    canvas.onwheel = (e) => {
        if (!graph.classList.contains('expanded') && !e.ctrlKey) return;
        e.preventDefault();
        scale(Math.exp(-e.deltaY * 0.0015), e.offsetX, e.offsetY);
    };
    canvas.onpointerdown = (e) => {
        canvas.setPointerCapture(e.pointerId);
        drag = { n: hit(e), x: e.offsetX, y: e.offsetY, moved: false };
    };
    canvas.onpointermove = (e) => {
        if (!drag) {
            hover = hit(e);
            canvas.style.cursor = hover ? 'pointer' : 'grab';
            update();
            return;
        }
        const dx = e.offsetX - drag.x,
            dy = e.offsetY - drag.y;
        if (!drag.moved && Math.hypot(dx, dy) < 3) return;
        drag.moved = true;
        drag.x = e.offsetX;
        drag.y = e.offsetY;
        if (drag.n) {
            drag.n.x += dx / zoom;
            drag.n.y += dy / zoom;
            heat = 0.6;
            animate();
        } else {
            cx += dx;
            cy += dy;
            draw();
        }
    };
    canvas.onpointerup = () => {
        if (drag && !drag.moved) {
            focus = focus === drag.n ? null : drag.n;
            search.value = '';
        }
        drag = null;
        hover = null;
        update();
    };
    canvas.onpointercancel = () => {
        drag = null;
    };
    canvas.onpointerleave = () => {
        hover = null;
        update();
    };
    function reset() {
        focus = hover = null;
        search.value = '';
        fit();
        update();
    }
    search.oninput = () => {
        const q = search.value.trim().toLowerCase();
        if (!q) return reset();
        focus =
            nodes.find((n) => n.name.toLowerCase() === q) ||
            nodes.find((n) => (n.name + ' ' + (n.title || '')).toLowerCase().includes(q));
        if (focus) {
            zoom = Math.max(zoom, 1.15);
            cx = w / 2 - focus.x * zoom;
            cy = h / 2 - focus.y * zoom;
        }
        update();
        if (!focus) info.textContent = 'No matching skill or project';
    };

    graph.querySelector('#zoomIn').onclick = () => scale(1.3);
    graph.querySelector('#zoomOut').onclick = () => scale(1 / 1.3);
    graph.querySelector('#fit').onclick = reset;
    function toggleSize() {
        const expanded = graph.classList.toggle('expanded');
        expand.textContent = expanded ? 'Close' : 'Expand';
        expand.setAttribute('aria-expanded', String(expanded));
    }
    expand.onclick = toggleSize;
    graph.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (graph.classList.contains('expanded')) toggleSize();
            else reset();
        }
        if (e.target !== canvas) return;
        const direction = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key];
        if (direction) {
            e.preventDefault();
            hover = null;
            search.value = nodes[(nodes.indexOf(focus) + direction + nodes.length) % nodes.length].name;
            search.oninput();
        }
        if (e.key === 'Enter' && focus?.url) source.click();
    });
    for (let i = 0; i < 240; i++) physics();
    graph.hidden = false;
    new ResizeObserver(resize).observe(canvas);
    new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible) animate();
    }).observe(graph);
    resize();
    animate();
})();
