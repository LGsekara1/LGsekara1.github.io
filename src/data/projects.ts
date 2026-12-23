export const categories = {
    robotics: 'Robotics',
    digital: 'FPGA & digital',
    rf: 'RF',
    embedded: 'Embedded',
};

export interface Project {
    categories: (keyof typeof categories)[];
    slug: string;
    repo: string | string[];
    graphTopic?: string;
    fitImage?: boolean;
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
        categories: ['digital'],
        repo: "LGsekara1/HW_Accelerator",
        title: "Custom hardware accelerator for stereo block matching",
        status: "Completed",
        description: "A Nios V processor controls an FPGA stereo matching accelerator. All 100 disparity maps in a 640 × 480 benchmark matched the software reference.",
        image: "media/HW accelerator/cover.jpg"
    },
    {
        slug: "grip-project",
        categories: ['robotics', 'embedded'],
        repo: "LGsekara1/Glove_Rejection_and_Inspection_Process_-GRIP-",
        title: "Industrial Glove Inspection Robot (GRIP)",
        status: "Ongoing",
        description: "GRIP uses computer vision and a five-bar SCARA robot to sort gloves. I designed the STM32H7 controller PCB and helped deploy the prototype.",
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
        categories: ['embedded'],
        repo: "LGsekara1/EDP_Firework_Control_Panel",
        title: "Remote Firework Control System",
        status: "Completed",
        description: "A mobile app coordinates a network of ESP32 firework controllers. I led the team and helped implement and test the ESP-NOW protocol.",
        image: "media/Detonators.jpeg"
    },
    {
        slug: "rf-power-detector",
        categories: ['rf'],
        repo: "LGsekara1/Multi-channel-RF-level-detector",
        title: "RF Power Detector",
        status: "Completed",
        description: "A portable RF power detector displays signal strength at 433 MHz and 915 MHz. I led the team and routed the four-layer RF PCB.",
        image: "media/RF_power.jpeg"
    },
    {
        slug: "robotnik-project",
        categories: ['robotics'],
        repo: "LGsekara1/Robotnik",
        title: "Robotnik - Multipurpose Robot",
        status: "Completed",
        description: "Robotnik follows lines and curved walls, climbs ramps, picks up boxes and shoots balls. I designed its power distribution and integrated the sensors.",
        image: "media/Robotnik.jpeg"
    },
    {
        slug: "am-transceiver-project",
        categories: ['rf'],
        repo: "LGsekara1/27MHz-Transmitter-Receiver",
        title: "27 MHz AM Transmitter and Receiver",
        status: "Completed",
        description: "A discrete 27 MHz AM radio link transmits voice signals. I designed the receiver, from the tuned LC input to the audio filter.",
        image: "media/27MHz_TX_RX.png"
    },
    {
        slug: "gp7-project",
        categories: ['robotics'],
        repo: "LGsekara1/YASCAWA_GP7_sim",
        graphTopic: "robotics",
        title: "Yaskawa GP7 Simulated Manipulation",
        status: "Completed",
        description: "A six-axis robot picks up a cube and places it upright in Gazebo. A ROS 2 dashboard tracks the arm and gripper throughout the move.",
        image: "media/gp7/gazebo_world.png"
    },
    {
        slug: "ecg-monitor",
        categories: ['embedded'],
        repo: "LGsekara1/ECG_Monitor",
        graphTopic: "pcb",
        title: "ECG Monitor",
        status: "Completed",
        description: "A four-layer wearable ECG board combines analog signal conditioning, 24-bit conversion and Bluetooth Low Energy on a single PCB.",
        image: "media/ecg/3D_PCB.png",
        fitImage: true
    },
    {
        slug: "digital-arithmetic",
        categories: ['digital'],
        repo: ["LGsekara1/Integer_divider", "LGsekara1/Integer_Multiplier", "LGsekara1/Matrix_Multiplier"],
        graphTopic: "hardware",
        title: "Configurable Digital Arithmetic Circuits",
        status: "Completed",
        description: "Three SystemVerilog projects explore integer division, integer multiplication and matrix multiplication on the DE0-Nano FPGA.",
        image: "media/arithmetic/matrix_systolic_architecture.svg",
        fitImage: true
    }
];

export const grip = projects.find(project => project.slug === "grip-project")!;
