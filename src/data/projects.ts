export interface Project {
    slug: string;
    repo: string;
    title: string;
    status: 'Completed' | 'Ongoing';
    description: string;
    image: string;
    currentWork?: string;
    phases?: string[];
}

export const projects: Project[] = [
    {
        slug: "hw-accelerator-project",
        repo: "LGsekara1/HW_Accelerator",
        title: "Custom hardware accelerator for stereo block matching",
        status: "Completed",
        description: "A Nios V soft-core processor controls an FPGA accelerator that matches stereo images to estimate depth.",
        image: "media/HW accelerator/cover.jpg"
    },
    {
        slug: "grip-project",
        repo: "LGsekara1/Glove_Rejection_and_Inspection_Process_-GRIP-",
        title: "Industrial Glove Inspection Robot (GRIP)",
        status: "Ongoing",
        description: "GRIP combines computer vision and robotic actuation to inspect gloves and remove defective ones from the production line.",
        image: "media/GRIP.jpeg",
        currentWork: "Phase 4 is underway. We’re developing the minimum viable product (MVP) after deploying the prototype.",
        phases: [
            "PoC for robotic actuation",
            "PoC for the computer vision pipeline",
            "Prototype deployed",
            "MVP development"
        ]
    },
    {
        slug: "firework-project",
        repo: "LGsekara1/EDP_Firework_Control_Panel",
        title: "Remote Firework Control System",
        status: "Completed",
        description: "Distributed ESP32 ignition system using ESP-NOW with custom PCB and wireless synchronization via mobile-app commands.",
        image: "media/Detonators.jpeg"
    },
    {
        slug: "rf-power-detector",
        repo: "LGsekara1/Multi-channel-RF-level-detector",
        title: "RF Power Detector",
        status: "Completed",
        description: "Dual-band RF detector operating at 433MHz and 915MHz with impedance matching and RF PCB layout.",
        image: "media/RF_power.jpeg"
    },
    {
        slug: "robotnik-project",
        repo: "LGsekara1/Robotnik",
        title: "Robotnik - Multipurpose Robot",
        status: "Completed",
        description: "A robot designed for a competition that can follow lines and walls, pick and shoot balls and climb ramps.",
        image: "media/Robotnik.jpeg"
    },
    {
        slug: "am-transceiver-project",
        repo: "LGsekara1/27MHz-Transmitter-Receiver",
        title: "27 MHz - Transmiter and Receiver",
        status: "Completed",
        description: "A transmitter and receiver that uses AM at 27MHz using classic analog electronics.",
        image: "media/27MHz_TX_RX.png"
    }
];

export const grip = projects.find(project => project.slug === "grip-project")!;
