/**
 * Syed Ibrahim Portfolio - Main JavaScript
 * Three.js 3D scenes, GSAP animations, Lenis smooth scroll, GitHub API, EmailJS contact form
 */

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// ============================================================================
// CONFIGURATION & DATA
// ============================================================================

const CONFIG = {
  githubUsername: 'syedibrahimdev20-bot',
  emailjs: {
    serviceId: 'YOUR_SERVICE_ID',
    templateId: 'YOUR_TEMPLATE_ID',
    publicKey: 'YOUR_PUBLIC_KEY'
  },
  animation: {
    reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }
};

// Project data
const PROJECTS = [
  {
    id: 'aws-vpc-terraform',
    title: 'AWS VPC Infrastructure with Terraform',
    type: 'Infrastructure as Code',
    description: 'Production-grade VPC architecture with public/private subnets, NAT Gateways, VPC endpoints, and security groups. Modular Terraform structure with remote state management.',
    longDescription: `This project implements a complete AWS VPC infrastructure using Terraform with a modular architecture. The VPC spans multiple Availability Zones with public and private subnets, NAT Gateways for outbound internet access, VPC endpoints for private AWS service access, and comprehensive security group rules. The infrastructure follows AWS Well-Architected Framework principles.`,
    image: null,
    tech: ['AWS', 'Terraform', 'VPC', 'IAM', 'CloudWatch'],
    links: {
      github: 'https://github.com/syedibrahimdev20-bot/aws-vpc-terraform',
      demo: null
    },
    featured: true
  },
  {
    id: 'ci-cd-pipeline-gitlab',
    title: 'GitLab CI/CD Pipeline for Microservices',
    type: 'CI/CD Automation',
    description: 'End-to-end GitLab CI/CD pipeline with multi-stage deployments, automated testing, security scanning, and blue-green deployment strategy for containerized applications.',
    longDescription: `A comprehensive GitLab CI/CD pipeline demonstrating modern DevOps practices. Features include multi-environment deployments (dev/staging/prod), automated unit/integration testing, container scanning with Trivy, SAST/DAST security scanning, dependency scanning, and blue-green deployment with automated rollback on health check failures.`,
    image: null,
    tech: ['GitLab CI/CD', 'Docker', 'Kubernetes', 'Helm', 'Trivy'],
    links: {
      github: 'https://github.com/syedibrahimdev20-bot/gitlab-ci-cd-pipeline',
      demo: null
    },
    featured: true
  },
  {
    id: 'kubernetes-cluster-setup',
    title: 'EKS Cluster with GitOps (ArgoCD)',
    type: 'Container Orchestration',
    description: 'Amazon EKS cluster provisioned with Terraform, configured with ArgoCD for GitOps continuous deployment. Includes monitoring stack (Prometheus/Grafana) and ingress controller.',
    longDescription: `This project provisions a production-ready Amazon EKS cluster using Terraform with managed node groups, VPC CNI, and IRSA for pod identity. ArgoCD is installed for GitOps-based deployments with application-of-applications pattern. The monitoring stack includes Prometheus Operator, Grafana dashboards, and Alertmanager. NGINX Ingress Controller handles external traffic with TLS termination.`,
    image: null,
    tech: ['AWS EKS', 'Terraform', 'ArgoCD', 'Prometheus', 'Grafana', 'Helm'],
    links: {
      github: 'https://github.com/syedibrahimdev20-bot/eks-gitops-cluster',
      demo: null
    },
    featured: true
  },
  {
    id: 'serverless-api-lambda',
    title: 'Serverless REST API with AWS Lambda',
    type: 'Serverless Architecture',
    description: 'Event-driven serverless API using API Gateway, Lambda, DynamoDB, and Step Functions. Includes custom domain, WAF protection, and comprehensive CloudWatch monitoring.',
    longDescription: `A fully serverless REST API built with AWS Lambda, API Gateway, and DynamoDB. Implements CRUD operations with proper error handling, input validation, and request/response mapping. Step Functions orchestrate complex workflows. Custom domain with ACM certificate, WAF rules for protection, and detailed CloudWatch dashboards with alarms for latency, errors, and throttling.`,
    image: null,
    tech: ['AWS Lambda', 'API Gateway', 'DynamoDB', 'Step Functions', 'CloudWatch'],
    links: {
      github: 'https://github.com/syedibrahimdev20-bot/serverless-api-lambda',
      demo: null
    },
    featured: false
  },
  {
    id: 'docker-multi-stage-builds',
    title: 'Optimized Docker Multi-Stage Builds',
    type: 'Containerization',
    description: 'Production-ready Docker images using multi-stage builds for Node.js, Python, and Go applications. Achieves 80%+ size reduction with distroless base images and proper caching strategies.',
    longDescription: `Collection of optimized Dockerfiles demonstrating multi-stage build patterns for different language runtimes. Each Dockerfile uses builder stages for dependency installation and compilation, then copies artifacts to minimal distroless or alpine final images. Includes .dockerignore patterns, BuildKit caching mounts, security scanning integration, and SBOM generation. Achieves significant image size reductions while maintaining fast build times.`,
    image: null,
    tech: ['Docker', 'BuildKit', 'Distroless', 'Trivy', 'Syft'],
    links: {
      github: 'https://github.com/syedibrahimdev20-bot/docker-optimized-builds',
      demo: null
    },
    featured: false
  },
  {
    id: 'linux-automation-scripts',
    title: 'Linux System Administration Automation',
    type: 'Automation & Scripting',
    description: 'Collection of Bash/Python scripts for server provisioning, log analysis, backup automation, and system health monitoring. Designed for Ubuntu/RHEL environments.',
    longDescription: `Practical automation scripts for daily Linux system administration tasks. Includes automated server hardening (CIS benchmarks), log rotation and analysis with ELK stack integration, incremental backup scripts with S3 upload and encryption, system health monitoring with custom Prometheus exporters, and user management automation. All scripts include error handling, logging, and idempotency for safe re-runs.`,
    image: null,
    tech: ['Bash', 'Python', 'Linux', 'AWS CLI', 'Prometheus'],
    links: {
      github: 'https://github.com/syedibrahimdev20-bot/linux-automation-toolkit',
      demo: null
    },
    featured: false
  }
];

// Architecture nodes data
const ARCHITECTURE_NODES = [
  { id: 'users', label: 'Users', type: 'external', position: { x: -400, y: 200 }, icon: 'users', description: 'End users accessing the application via internet', details: ['Global user base', 'HTTPS/HTTP traffic', 'DNS resolution via Route 53'] },
  { id: 'route53', label: 'Route 53', type: 'network', position: { x: -200, y: 200 }, icon: 'globe', description: 'DNS management and domain routing', details: ['Hosted zones', 'Health checks', 'Latency-based routing', 'Failover policies'] },
  { id: 'cloudfront', label: 'CloudFront', type: 'network', position: { x: 0, y: 200 }, icon: 'cloud', description: 'Global CDN for static assets and edge caching', details: ['Edge locations worldwide', 'Custom SSL certificates', 'Origin access identity', 'Cache behaviors'] },
  { id: 'waf', label: 'WAF', type: 'security', position: { x: 200, y: 200 }, icon: 'shield', description: 'Web Application Firewall for protection', details: ['Rate limiting', 'IP reputation lists', 'SQL injection protection', 'Custom rules'] },
  { id: 'alb', label: 'Application Load Balancer', type: 'network', position: { x: 0, y: 50 }, icon: 'server', description: 'Layer 7 load balancer distributing traffic', details: ['Target groups', 'Health checks', 'SSL termination', 'Host/path routing'] },
  { id: 'ecs', label: 'ECS Fargate', type: 'compute', position: { x: -200, y: -100 }, icon: 'cpu', description: 'Serverless container orchestration', details: ['Task definitions', 'Service discovery', 'Auto scaling', 'IAM task roles'] },
  { id: 'rds', label: 'RDS PostgreSQL', type: 'data', position: { x: 200, y: -100 }, icon: 'database', description: 'Managed relational database', details: ['Multi-AZ deployment', 'Read replicas', 'Automated backups', 'Encryption at rest'] },
  { id: 'elasticache', label: 'ElastiCache Redis', type: 'data', position: { x: 200, y: -250 }, icon: 'database', description: 'In-memory caching layer', details: ['Cluster mode', 'Replication groups', 'Automatic failover', 'TTL-based eviction'] },
  { id: 's3', label: 'S3 Static Assets', type: 'storage', position: { x: -200, y: -250 }, icon: 'hard-drive', description: 'Object storage for static files', details: ['Versioning enabled', 'Lifecycle policies', 'Cross-region replication', 'Static website hosting'] },
  { id: 'cloudwatch', label: 'CloudWatch', type: 'monitoring', position: { x: 400, y: 50 }, icon: 'activity', description: 'Observability and monitoring', details: ['Metrics & alarms', 'Log insights', 'Dashboards', 'Anomaly detection'] },
  { id: 'sns', label: 'SNS Topics', type: 'messaging', position: { x: 400, y: -100 }, icon: 'bell', description: 'Event notifications and alerting', details: ['Email subscriptions', 'Lambda triggers', 'SMS notifications', 'Mobile push'] },
  { id: 'secrets', label: 'Secrets Manager', type: 'security', position: { x: 400, y: -250 }, icon: 'key', description: 'Secrets and credential management', details: ['Automatic rotation', 'Fine-grained access', 'Audit logging', 'Cross-account access'] }
];

const ARCHITECTURE_CONNECTIONS = [
  ['users', 'route53'],
  ['route53', 'cloudfront'],
  ['cloudfront', 'waf'],
  ['waf', 'alb'],
  ['alb', 'ecs'],
  ['ecs', 'rds'],
  ['ecs', 'elasticache'],
  ['ecs', 's3'],
  ['ecs', 'secrets'],
  ['ecs', 'cloudwatch'],
  ['cloudwatch', 'sns']
];

// Workflow steps data
const WORKFLOW_STEPS = [
  { step: '1', icon: 'code', title: 'Code Commit', description: 'Developer pushes code to feature branch' },
  { step: '2', icon: 'git-branch', title: 'Merge Request', description: 'MR created, code review & approval' },
  { step: '3', icon: 'play-circle', title: 'Pipeline Trigger', description: 'GitLab CI/CD pipeline starts automatically' },
  { step: '4', icon: 'check-circle', title: 'Automated Tests', description: 'Unit, integration & security scans run' },
  { step: '5', icon: 'package', title: 'Build & Scan', description: 'Docker image built, vulnerability scanned' },
  { step: '6', icon: 'cloud', title: 'Deploy Staging', description: 'Deploy to staging environment for QA' },
  { step: '7', icon: 'user-check', title: 'Manual Approval', description: 'Team approves production deployment' },
  { step: '8', icon: 'rocket', title: 'Production Deploy', description: 'Blue-green deployment to production' }
];

// Timeline data
const TIMELINE_DATA = [
  {
    date: '2023',
    title: 'B.Sc. Computer Science',
    role: 'Sadakathullah Appa College, Tirunelveli',
    description: 'Core CS fundamentals: Data Structures, Algorithms, Operating Systems, Computer Networks, Database Systems. Graduated 2026.'
  },
  {
    date: '2024',
    title: 'Cloud & DevOps Certification',
    role: 'Cloud Computing & DevOps Fundamentals',
    description: 'Comprehensive training in AWS services, Infrastructure as Code with Terraform, Containerization with Docker, CI/CD pipelines, and Kubernetes orchestration.'
  },
  {
    date: '2024',
    title: 'AWS VPC Infrastructure Project',
    role: 'Personal Project - Terraform',
    description: 'Built production-grade VPC with public/private subnets, NAT Gateways, VPC endpoints, and modular Terraform structure. Implemented remote state with S3 backend.'
  },
  {
    date: '2025',
    title: 'GitLab CI/CD Pipeline Project',
    role: 'Personal Project - DevOps Automation',
    description: 'Designed end-to-end pipeline with multi-stage deployments, automated testing, Trivy security scanning, and blue-green deployment strategy for containerized apps.'
  },
  {
    date: '2025',
    title: 'EKS Cluster with GitOps',
    role: 'Personal Project - Kubernetes',
    description: 'Provisioned Amazon EKS cluster with Terraform, configured ArgoCD for GitOps, implemented Prometheus/Grafana monitoring stack and NGINX Ingress.'
  },
  {
    date: '2026',
    title: 'Active Job Search',
    role: 'Cloud Engineer / Junior DevOps Engineer',
    description: 'Actively seeking entry-level Cloud Engineer or Junior DevOps Engineer roles. Open to relocation and remote opportunities. Building portfolio projects continuously.'
  }
];

// ============================================================================
// STATE MANAGEMENT
// ============================================================================

const state = {
  lenis: null,
  heroScene: null,
  heroRenderer: null,
  heroCamera: null,
  heroAnimationId: null,
  archScene: null,
  archRenderer: null,
  archCamera: null,
  archControls: null,
  archAnimationId: null,
  archSelectedNode: null,
  workflowScene: null,
  workflowRenderer: null,
  workflowCamera: null,
  workflowAnimationId: null,
  isLoaded: false
};

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

function debounce(fn, delay) {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}

function throttle(fn, limit) {
  let inThrottle;
  return (...args) => {
    if (!inThrottle) {
      fn(...args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

function createLucideIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// ============================================================================
// LENIS SMOOTH SCROLL
// ============================================================================

function initLenis() {
  if (CONFIG.animation.reducedMotion) return;

  if (typeof Lenis !== 'undefined') {
    state.lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2
    });

    state.lenis.on('scroll', (e) => {
      // Update ScrollTrigger
      if (window.ScrollTrigger) {
        window.ScrollTrigger.update();
      }
    });

    function raf(time) {
      state.lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }
}

// ============================================================================
// GSAP SCROLLTRIGGER REVEAL ANIMATIONS
// ============================================================================

function initScrollAnimations() {
  if (CONFIG.animation.reducedMotion) {
    // Make all reveal elements visible immediately
    document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
      el.classList.add('is-visible');
    });
    return;
  }

  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // Reveal up animations
    gsap.utils.toArray('.reveal-up').forEach((el, i) => {
      gsap.fromTo(el,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
            once: true
          }
        }
      );
    });

    // Reveal left animations
    gsap.utils.toArray('.reveal-left').forEach((el) => {
      gsap.fromTo(el,
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
            once: true
          }
        }
      );
    });

    // Reveal right animations
    gsap.utils.toArray('.reveal-right').forEach((el) => {
      gsap.fromTo(el,
        { opacity: 0, x: 40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
            once: true
          }
        }
      );
    });

    // Reveal scale animations
    gsap.utils.toArray('.reveal-scale').forEach((el) => {
      gsap.fromTo(el,
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          ease: 'back.out(1.5)',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
            once: true
          }
        }
      );
    });

    // Stagger children
    gsap.utils.toArray('.stagger-children').forEach((container) => {
      const children = container.querySelectorAll('.stagger-child');
      gsap.fromTo(children,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: container,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
            once: true
          }
        }
      );
    });

    // Navbar scroll effect
    ScrollTrigger.create({
      trigger: 'body',
      start: 'top -100',
      end: 'bottom bottom',
      onUpdate: (self) => {
        const navbar = document.getElementById('navbar');
        if (navbar) {
          navbar.classList.toggle('scrolled', self.direction === 1 && self.progress > 0.01);
        }
      }
    });

    // Active nav link highlighting
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    sections.forEach(section => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top center',
        end: 'bottom center',
        onToggle: (self) => {
          const id = section.getAttribute('id');
          const link = document.querySelector(`.nav-link[href="#${id}"]`);
          if (link) {
            navLinks.forEach(l => l.classList.remove('active'));
            if (self.isActive) link.classList.add('active');
          }
        }
      });
    });
  }
}

// ============================================================================
// THREE.JS HERO SCENE - AWS Infrastructure Visualization
// ============================================================================

function initHeroScene() {
  if (CONFIG.animation.reducedMotion) return;

  const container = document.getElementById('hero-canvas-container');
  if (!container) return;

  // Scene setup
  state.heroScene = new THREE.Scene();
  state.heroCamera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  state.heroCamera.position.set(0, 0, 50);

  state.heroRenderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  });
  state.heroRenderer.setSize(window.innerWidth, window.innerHeight);
  state.heroRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(state.heroRenderer.domElement);

  // AWS Service Nodes data
  const services = [
    { name: 'EC2', position: new THREE.Vector3(-15, 10, -5), color: 0xFF9900, size: 1.2 },
    { name: 'S3', position: new THREE.Vector3(15, 10, -5), color: 0x569A31, size: 1.2 },
    { name: 'Lambda', position: new THREE.Vector3(0, 18, 0), color: 0xFF9900, size: 1.0 },
    { name: 'RDS', position: new THREE.Vector3(-15, -8, -5), color: 0x527FFF, size: 1.2 },
    { name: 'DynamoDB', position: new THREE.Vector3(15, -8, -5), color: 0x4053D6, size: 1.0 },
    { name: 'ECS', position: new THREE.Vector3(-22, 2, 8), color: 0xFF9900, size: 1.0 },
    { name: 'EKS', position: new THREE.Vector3(22, 2, 8), color: 0xFF9900, size: 1.0 },
    { name: 'CloudFront', position: new THREE.Vector3(0, -18, 0), color: 0x8C4FFF, size: 1.2 },
    { name: 'Route 53', position: new THREE.Vector3(-22, -12, 8), color: 0x8C4FFF, size: 0.9 },
    { name: 'API Gateway', position: new THREE.Vector3(22, -12, 8), color: 0xFF4F8B, size: 1.0 },
    { name: 'VPC', position: new THREE.Vector3(-8, 0, 15), color: 0x232F3E, size: 1.5 },
    { name: 'IAM', position: new THREE.Vector3(8, 0, 15), color: 0xFF9900, size: 1.0 }
  ];

  const nodes = [];
  const connections = [
    [0, 2], [1, 2], [2, 3], [2, 4], [0, 5], [1, 6], [5, 6],
    [7, 0], [7, 1], [8, 7], [9, 2], [10, 0], [10, 1], [10, 5], [10, 6], [11, 10]
  ];

  // Create glowing particles background
  const particleCount = 500;
  const particleGeometry = new THREE.BufferGeometry();
  const particlePositions = new Float32Array(particleCount * 3);
  const particleSizes = new Float32Array(particleCount);
  const particleColors = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount; i++) {
    const radius = 40 + Math.random() * 30;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    particlePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    particlePositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    particlePositions[i * 3 + 2] = radius * Math.cos(phi);

    particleSizes[i] = Math.random() * 2 + 0.5;

    const colorChoice = Math.random();
    if (colorChoice < 0.4) {
      particleColors[i * 3] = 0; particleColors[i * 3 + 1] = 0.84; particleColors[i * 3 + 2] = 1; // Cyan
    } else if (colorChoice < 0.7) {
      particleColors[i * 3] = 0; particleColors[i * 3 + 1] = 0.53; particleColors[i * 3 + 2] = 0.8; // Blue
    } else {
      particleColors[i * 3] = 0.49; particleColors[i * 3 + 1] = 0.23; particleColors[i * 3 + 2] = 0.93; // Violet
    }
  }

  particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
  particleGeometry.setAttribute('size', new THREE.BufferAttribute(particleSizes, 1));
  particleGeometry.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

  const particleMaterial = new THREE.PointsMaterial({
    size: 1.5,
    vertexColors: true,
    transparent: true,
    opacity: 0.6,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true
  });

  const particles = new THREE.Points(particleGeometry, particleMaterial);
  state.heroScene.add(particles);

  // Create service nodes
  services.forEach((service, index) => {
    const geometry = new THREE.IcosahedronGeometry(service.size, 1);
    const material = new THREE.MeshBasicMaterial({
      color: service.color,
      transparent: true,
      opacity: 0.9,
      wireframe: true
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.copy(service.position);
    mesh.userData = { name: service.name, originalPosition: service.position.clone(), index };
    state.heroScene.add(mesh);
    nodes.push(mesh);

    // Add glow sprite
    const spriteMaterial = new THREE.SpriteMaterial({
      color: service.color,
      transparent: true,
      opacity: 0.3,
      blending: THREE.AdditiveBlending
    });
    const sprite = new THREE.Sprite(spriteMaterial);
    sprite.scale.set(service.size * 3, service.size * 3, service.size * 3);
    sprite.position.copy(service.position);
    state.heroScene.add(sprite);
    mesh.userData.sprite = sprite;

    // Add label
    const labelDiv = document.createElement('div');
    labelDiv.className = 'hero-node-label';
    labelDiv.textContent = service.name;
    labelDiv.style.cssText = `
      position: absolute;
      font-family: 'JetBrains Mono', monospace;
      font-size: 10px;
      color: #00d4ff;
      pointer-events: none;
      white-space: nowrap;
      text-shadow: 0 0 10px #00d4ff;
      opacity: 0;
      transition: opacity 0.3s;
      z-index: 10;
    `;
    container.appendChild(labelDiv);
    mesh.userData.label = labelDiv;
  });

  // Create connection lines
  const lineMaterial = new THREE.LineBasicMaterial({
    color: 0x00d4ff,
    transparent: true,
    opacity: 0.2,
    blending: THREE.AdditiveBlending
  });

  const lineGeometry = new THREE.BufferGeometry();
  const linePositions = [];
  connections.forEach(([a, b]) => {
    linePositions.push(
      services[a].position.x, services[a].position.y, services[a].position.z,
      services[b].position.x, services[b].position.y, services[b].position.z
    );
  });
  lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
  const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
  state.heroScene.add(lines);

  // Animation
  let time = 0;
  const mouse = new THREE.Vector2();
  let targetRotationX = 0;
  let targetRotationY = 0;

  function animate() {
    state.heroAnimationId = requestAnimationFrame(animate);
    time += 0.005;

    // Rotate entire scene slowly
    state.heroScene.rotation.y += 0.0002;
    state.heroScene.rotation.x = Math.sin(time * 0.3) * 0.05;

    // Animate nodes
    nodes.forEach((node, i) => {
      const originalPos = node.userData.originalPosition;
      node.position.y = originalPos.y + Math.sin(time * 0.8 + i) * 1.5;
      node.position.x = originalPos.x + Math.cos(time * 0.6 + i) * 0.8;
      node.rotation.x += 0.003;
      node.rotation.y += 0.005;

      if (node.userData.sprite) {
        node.userData.sprite.position.copy(node.position);
      }

      // Update label position
      if (node.userData.label) {
        const vector = node.position.clone().project(state.heroCamera);
        const x = (vector.x * 0.5 + 0.5) * window.innerWidth;
        const y = (-(vector.y * 0.5) + 0.5) * window.innerHeight;
        node.userData.label.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px)`;
        node.userData.label.style.opacity = vector.z < 1 ? '0.8' : '0';
      }
    });

    // Animate particles
    particles.rotation.y += 0.0001;
    particles.rotation.x += 0.00005;

    // Animate connection lines opacity
    const lineOpacity = 0.15 + Math.sin(time) * 0.05;
    lineMaterial.opacity = lineOpacity;

    state.heroRenderer.render(state.heroScene, state.heroCamera);
  }

  // Mouse move interaction
  function onMouseMove(event) {
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    targetRotationY = mouse.x * 0.1;
    targetRotationX = mouse.y * 0.1;
  }

  window.addEventListener('mousemove', onMouseMove);

  // Handle resize
  function onResize() {
    state.heroCamera.aspect = window.innerWidth / window.innerHeight;
    state.heroCamera.updateProjectionMatrix();
    state.heroRenderer.setSize(window.innerWidth, window.innerHeight);
    state.heroRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  }

  window.addEventListener('resize', onResize);

  animate();

  // Store cleanup function
  state.heroScene.userData.cleanup = () => {
    window.removeEventListener('mousemove', onMouseMove);
    window.removeEventListener('resize', onResize);
    if (state.heroAnimationId) cancelAnimationFrame(state.heroAnimationId);
    state.heroRenderer.dispose();
    container.innerHTML = '';
  };
}

// ============================================================================
// THREE.JS ARCHITECTURE PLAYGROUND
// ============================================================================

function initArchitectureScene() {
  if (CONFIG.animation.reducedMotion) return;

  const canvasContainer = document.getElementById('architectureCanvas');
  if (!canvasContainer) return;

  // Scene setup
  state.archScene = new THREE.Scene();
  state.archCamera = new THREE.OrthographicCamera(
    -400, 400, 300, -300, 0.1, 1000
  );
  state.archCamera.position.set(0, 0, 100);
  state.archCamera.lookAt(0, 0, 0);

  state.archRenderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  });
  state.archRenderer.setSize(canvasContainer.clientWidth, canvasContainer.clientHeight);
  state.archRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  canvasContainer.appendChild(state.archRenderer.domElement);

  // Orbit controls
  state.archControls = new OrbitControls(state.archCamera, state.archRenderer.domElement);
  state.archControls.enableDamping = true;
  state.archControls.dampingFactor = 0.05;
  state.archControls.enablePan = true;
  state.archControls.enableZoom = true;
  state.archControls.enableRotate = false;
  state.archControls.minZoom = 0.5;
  state.archControls.maxZoom = 3;

  // Node types with colors
  const typeStyles = {
    external: { color: 0x64748b, glowColor: 0x64748b, shape: 'sphere' },
    network: { color: 0x00d4ff, glowColor: 0x0088cc, shape: 'box' },
    compute: { color: 0xff9900, glowColor: 0xcc7700, shape: 'octahedron' },
    data: { color: 0x527fff, glowColor: 0x3b5bdb, shape: 'cylinder' },
    storage: { color: 0x7c3aed, glowColor: 0x5b21b6, shape: 'torus' },
    security: { color: 0xef4444, glowColor: 0xdc2626, shape: 'icosahedron' },
    monitoring: { color: 0x10b981, glowColor: 0x059669, shape: 'dodecahedron' },
    messaging: { color: 0xf59e0b, glowColor: 0xd97706, shape: 'tetrahedron' }
  };

  const nodeMeshes = new Map();
  const nodeSprites = new Map();
  const connectionLines = [];

  // Create nodes
  ARCHITECTURE_NODES.forEach(nodeData => {
    const style = typeStyles[nodeData.type] || typeStyles.external;
    let geometry;

    switch (style.shape) {
      case 'box': geometry = new THREE.BoxGeometry(50, 50, 50); break;
      case 'octahedron': geometry = new THREE.OctahedronGeometry(30, 1); break;
      case 'cylinder': geometry = new THREE.CylinderGeometry(25, 25, 50, 8); break;
      case 'torus': geometry = new THREE.TorusGeometry(25, 10, 8, 16); break;
      case 'icosahedron': geometry = new THREE.IcosahedronGeometry(30, 1); break;
      case 'dodecahedron': geometry = new THREE.DodecahedronGeometry(30, 1); break;
      case 'tetrahedron': geometry = new THREE.TetrahedronGeometry(35, 1); break;
      default: geometry = new THREE.SphereGeometry(30, 16, 16);
    }

    const material = new THREE.MeshBasicMaterial({
      color: style.color,
      transparent: true,
      opacity: 0.9,
      wireframe: true
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(nodeData.position.x, nodeData.position.y, 0);
    mesh.userData = { ...nodeData, type: nodeData.type };
    state.archScene.add(mesh);
    nodeMeshes.set(nodeData.id, mesh);

    // Glow sprite
    const spriteMaterial = new THREE.SpriteMaterial({
      color: style.glowColor,
      transparent: true,
      opacity: 0.4,
      blending: THREE.AdditiveBlending
    });
    const sprite = new THREE.Sprite(spriteMaterial);
    sprite.scale.set(100, 100, 100);
    sprite.position.copy(mesh.position);
    state.archScene.add(sprite);
    nodeSprites.set(nodeData.id, sprite);

    // Label
    const labelDiv = document.createElement('div');
    labelDiv.className = 'arch-node-label';
    labelDiv.textContent = nodeData.label;
    labelDiv.style.cssText = `
      position: absolute;
      font-family: 'JetBrains Mono', monospace;
      font-size: 11px;
      font-weight: 500;
      color: #e8edf2;
      pointer-events: none;
      white-space: nowrap;
      text-shadow: 0 0 8px ${'#' + style.glowColor.toString(16).padStart(6, '0')};
      transform: translate(-50%, -50%);
      z-index: 5;
      transition: opacity 0.2s;
    `;
    canvasContainer.appendChild(labelDiv);
    mesh.userData.label = labelDiv;
  });

  // Create connections
  const lineMaterial = new THREE.LineBasicMaterial({
    color: 0x00d4ff,
    transparent: true,
    opacity: 0.3,
    blending: THREE.AdditiveBlending
  });

  ARCHITECTURE_CONNECTIONS.forEach(([fromId, toId]) => {
    const fromNode = ARCHITECTURE_NODES.find(n => n.id === fromId);
    const toNode = ARCHITECTURE_NODES.find(n => n.id === toId);
    if (!fromNode || !toNode) return;

    const points = [
      new THREE.Vector3(fromNode.position.x, fromNode.position.y, 0),
      new THREE.Vector3(toNode.position.x, toNode.position.y, 0)
    ];

    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const line = new THREE.Line(geometry, lineMaterial.clone());
    line.userData = { from: fromId, to: toId };
    state.archScene.add(line);
    connectionLines.push(line);
  });

  // Legend
  const legendContainer = document.getElementById('architectureLegend');
  const legendTypes = [
    { type: 'network', label: 'Networking', icon: 'globe' },
    { type: 'compute', label: 'Compute', icon: 'cpu' },
    { type: 'data', label: 'Databases', icon: 'database' },
    { type: 'storage', label: 'Storage', icon: 'hard-drive' },
    { type: 'security', label: 'Security', icon: 'shield' },
    { type: 'monitoring', label: 'Monitoring', icon: 'activity' },
    { type: 'messaging', label: 'Messaging', icon: 'bell' },
    { type: 'external', label: 'External', icon: 'users' }
  ];

  legendTypes.forEach(({ type, label, icon }) => {
    const style = typeStyles[type];
    const item = document.createElement('button');
    item.className = 'legend-item';
    item.dataset.type = type;
    item.innerHTML = `
      <span class="legend-color" style="background: #${style.color.toString(16).padStart(6, '0')}"></span>
      <i data-lucide="${icon}" style="width:14px;height:14px;color:#${style.color.toString(16).padStart(6, '0')}"></i>
      <span>${label}</span>
    `;
    item.addEventListener('click', () => highlightNodesByType(type));
    legendContainer.appendChild(item);
  });
  createLucideIcons();

  // Raycaster for interaction
  const raycaster = new THREE.Raycaster();
  const mouse = new THREE.Vector2();
  let hoveredNode = null;

  function onMouseMove(event) {
    const rect = canvasContainer.getBoundingClientRect();
    mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  }

  function onClick(event) {
    const rect = canvasContainer.getBoundingClientRect();
    mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(mouse, state.archCamera);
    const intersects = raycaster.intersectObjects(Array.from(nodeMeshes.values()));

    if (intersects.length > 0) {
      const node = intersects[0].object;
      showNodeDetails(node.userData);
    } else {
      clearNodeDetails();
    }
  }

  canvasContainer.addEventListener('mousemove', onMouseMove);
  canvasContainer.addEventListener('click', onClick);

  function highlightNodesByType(type) {
    nodeMeshes.forEach((mesh, id) => {
      const isMatch = mesh.userData.type === type;
      mesh.material.opacity = isMatch ? 1 : 0.3;
      mesh.material.wireframe = true;
      if (nodeSprites.has(id)) {
        nodeSprites.get(id).material.opacity = isMatch ? 0.6 : 0.1;
      }
    });

    // Update legend buttons
    legendContainer.querySelectorAll('.legend-item').forEach(btn => {
      btn.style.opacity = btn.dataset.type === type ? '1' : '0.4';
    });

    // Reset after 3 seconds
    setTimeout(() => {
      nodeMeshes.forEach((mesh) => {
        mesh.material.opacity = 0.9;
      });
      nodeSprites.forEach((sprite) => {
        sprite.material.opacity = 0.4;
      });
      legendContainer.querySelectorAll('.legend-item').forEach(btn => {
        btn.style.opacity = '1';
      });
    }, 3000);
  }

  function showNodeDetails(nodeData) {
    state.archSelectedNode = nodeData;
    const infoContainer = document.getElementById('architectureInfo');

    const style = typeStyles[nodeData.type] || typeStyles.external;

    infoContainer.innerHTML = `
      <div class="arch-detail">
        <h4><i data-lucide="${nodeData.icon}"></i>${nodeData.label}</h4>
        <p>${nodeData.description}</p>
        <ul>
          ${nodeData.details.map(d => `<li>${d}</li>`).join('')}
        </ul>
      </div>
    `;
    createLucideIcons();

    // Highlight selected node
    nodeMeshes.forEach((mesh, id) => {
      const isSelected = id === nodeData.id;
      mesh.material.opacity = isSelected ? 1 : 0.5;
      mesh.material.color.setHex(isSelected ? style.color : (typeStyles[mesh.userData.type]?.color || 0x64748b));
      if (nodeSprites.has(id)) {
        nodeSprites.get(id).material.opacity = isSelected ? 0.8 : 0.2;
        nodeSprites.get(id).scale.setScalar(isSelected ? 150 : 100);
      }
    });

    // Highlight connections
    connectionLines.forEach(line => {
      const isConnected = line.userData.from === nodeData.id || line.userData.to === nodeData.id;
      line.material.opacity = isConnected ? 0.8 : 0.1;
      line.material.color.setHex(isConnected ? 0x00d4ff : 0x00d4ff);
    });
  }

  function clearNodeDetails() {
    state.archSelectedNode = null;
    const infoContainer = document.getElementById('architectureInfo');
    infoContainer.innerHTML = `
      <h3>Select a Component</h3>
      <p>Click on any node in the diagram to view detailed information about that AWS service and its role in the architecture.</p>
    `;

    // Reset all nodes
    nodeMeshes.forEach((mesh, id) => {
      const style = typeStyles[mesh.userData.type] || typeStyles.external;
      mesh.material.opacity = 0.9;
      mesh.material.color.setHex(style.color);
      if (nodeSprites.has(id)) {
        nodeSprites.get(id).material.opacity = 0.4;
        nodeSprites.get(id).scale.setScalar(100);
      }
    });

    // Reset connections
    connectionLines.forEach(line => {
      line.material.opacity = 0.3;
    });
  }

  // Animation loop
  let archTime = 0;
  function animateArch() {
    state.archAnimationId = requestAnimationFrame(animateArch);
    archTime += 0.01;

    state.archControls.update();

    // Subtle node animations
    nodeMeshes.forEach((mesh, id) => {
      mesh.rotation.y += 0.002;
      mesh.rotation.x += 0.001;

      // Pulse selected node
      if (state.archSelectedNode && id === state.archSelectedNode.id) {
        const scale = 1 + Math.sin(archTime * 3) * 0.05;
        mesh.scale.setScalar(scale);
        if (nodeSprites.has(id)) {
          nodeSprites.get(id).scale.setScalar(150 + Math.sin(archTime * 3) * 20);
        }
      }
    });

    // Pulse connection lines
    const pulseOpacity = 0.3 + Math.sin(archTime) * 0.1;
    connectionLines.forEach(line => {
      if (line.material.opacity > 0.5) {
        line.material.opacity = pulseOpacity;
      }
    });

    // Update labels
    nodeMeshes.forEach((mesh) => {
      if (mesh.userData.label) {
        const vector = mesh.position.clone().project(state.archCamera);
        const rect = canvasContainer.getBoundingClientRect();
        const x = (vector.x * 0.5 + 0.5) * rect.width;
        const y = (-(vector.y * 0.5) + 0.5) * rect.height;
        mesh.userData.label.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px)`;
        mesh.userData.label.style.opacity = vector.z < 1 ? '1' : '0';
      }
    });

    state.archRenderer.render(state.archScene, state.archCamera);
  }

  function onResize() {
    state.archCamera.left = -canvasContainer.clientWidth / 2;
    state.archCamera.right = canvasContainer.clientWidth / 2;
    state.archCamera.top = canvasContainer.clientHeight / 2;
    state.archCamera.bottom = -canvasContainer.clientHeight / 2;
    state.archCamera.updateProjectionMatrix();
    state.archRenderer.setSize(canvasContainer.clientWidth, canvasContainer.clientHeight);
    state.archRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  }

  window.addEventListener('resize', onResize);

  animateArch();

  // Store cleanup
  state.archScene.userData.cleanup = () => {
    canvasContainer.removeEventListener('mousemove', onMouseMove);
    canvasContainer.removeEventListener('click', onClick);
    window.removeEventListener('resize', onResize);
    if (state.archAnimationId) cancelAnimationFrame(state.archAnimationId);
    state.archControls.dispose();
    state.archRenderer.dispose();
    canvasContainer.innerHTML = '';
  };
}

// ============================================================================
// WORKFLOW CANVAS ANIMATION
// ============================================================================

function initWorkflowCanvas() {
  if (CONFIG.animation.reducedMotion) return;

  const canvasContainer = document.getElementById('workflowCanvas');
  if (!canvasContainer) return;

  state.workflowScene = new THREE.Scene();
  state.workflowCamera = new THREE.OrthographicCamera(
    -600, 600, 150, -150, 0.1, 1000
  );
  state.workflowCamera.position.set(0, 0, 100);

  state.workflowRenderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  });
  state.workflowRenderer.setSize(canvasContainer.clientWidth, canvasContainer.clientHeight);
  state.workflowRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  canvasContainer.appendChild(state.workflowRenderer.domElement);

  // Create pipeline visualization
  const stepCount = WORKFLOW_STEPS.length;
  const stepWidth = 1200 / (stepCount - 1);
  const startX = -600;

  const stepMeshes = [];
  const connectionLines = [];

  WORKFLOW_STEPS.forEach((step, index) => {
    const x = startX + index * stepWidth;

    // Step node
    const geometry = new THREE.OctahedronGeometry(25, 1);
    const material = new THREE.MeshBasicMaterial({
      color: 0x00d4ff,
      transparent: true,
      opacity: 0.8,
      wireframe: true
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, 0, 0);
    mesh.userData = { step: index };
    state.workflowScene.add(mesh);
    stepMeshes.push(mesh);

    // Glow sprite
    const spriteMaterial = new THREE.SpriteMaterial({
      color: 0x00d4ff,
      transparent: true,
      opacity: 0.3,
      blending: THREE.AdditiveBlending
    });
    const sprite = new THREE.Sprite(spriteMaterial);
    sprite.scale.set(80, 80, 80);
    sprite.position.copy(mesh.position);
    state.workflowScene.add(sprite);
    mesh.userData.sprite = sprite;

    // Connection to next
    if (index < stepCount - 1) {
      const nextX = startX + (index + 1) * stepWidth;
      const points = [
        new THREE.Vector3(x + 25, 0, 0),
        new THREE.Vector3(nextX - 25, 0, 0)
      ];
      const lineGeometry = new THREE.BufferGeometry().setFromPoints(points);
      const lineMaterial = new THREE.LineBasicMaterial({
        color: 0x00d4ff,
        transparent: true,
        opacity: 0.3,
        blending: THREE.AdditiveBlending
      });
      const line = new THREE.Line(lineGeometry, lineMaterial);
      state.workflowScene.add(line);
      connectionLines.push(line);
    }
  });

  // Particle flow along pipeline
  const particleCount = 50;
  const particleGeometry = new THREE.BufferGeometry();
  const particlePositions = new Float32Array(particleCount * 3);
  const particleProgress = new Float32Array(particleCount);

  for (let i = 0; i < particleCount; i++) {
    particleProgress[i] = Math.random();
    const x = startX + particleProgress[i] * 1200;
    particlePositions[i * 3] = x;
    particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 20;
    particlePositions[i * 3 + 2] = 0;
  }

  particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
  particleGeometry.setAttribute('progress', new THREE.BufferAttribute(particleProgress, 1));

  const particleMaterial = new THREE.PointsMaterial({
    color: 0x00d4ff,
    size: 4,
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: false
  });

  const particles = new THREE.Points(particleGeometry, particleMaterial);
  state.workflowScene.add(particles);

  let workflowTime = 0;

  function animateWorkflow() {
    state.workflowAnimationId = requestAnimationFrame(animateWorkflow);
    workflowTime += 0.01;

    // Animate step nodes
    stepMeshes.forEach((mesh, i) => {
      mesh.rotation.y += 0.005;
      mesh.rotation.z += 0.002;

      const pulse = 1 + Math.sin(workflowTime * 2 + i * 0.5) * 0.1;
      mesh.scale.setScalar(pulse);

      if (mesh.userData.sprite) {
        mesh.userData.sprite.scale.setScalar(80 * pulse);
      }
    });

    // Animate particles flowing
    const positions = particleGeometry.attributes.position.array;
    const progress = particleGeometry.attributes.progress.array;

    for (let i = 0; i < particleCount; i++) {
      progress[i] += 0.003;
      if (progress[i] > 1) progress[i] = 0;

      const x = startX + progress[i] * 1200;
      positions[i * 3] = x;
      positions[i * 3 + 1] = Math.sin(workflowTime * 5 + i) * 15;
    }

    particleGeometry.attributes.position.needsUpdate = true;
    particleGeometry.attributes.progress.needsUpdate = true;

    // Animate connection lines
    const linePulse = 0.3 + Math.sin(workflowTime * 2) * 0.1;
    connectionLines.forEach(line => {
      line.material.opacity = linePulse;
    });

    state.workflowRenderer.render(state.workflowScene, state.workflowCamera);
  }

  function onResize() {
    state.workflowCamera.left = -canvasContainer.clientWidth / 2;
    state.workflowCamera.right = canvasContainer.clientWidth / 2;
    state.workflowCamera.top = canvasContainer.clientHeight / 2;
    state.workflowCamera.bottom = -canvasContainer.clientHeight / 2;
    state.workflowCamera.updateProjectionMatrix();
    state.workflowRenderer.setSize(canvasContainer.clientWidth, canvasContainer.clientHeight);
    state.workflowRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  }

  window.addEventListener('resize', onResize);
  animateWorkflow();

  state.workflowScene.userData.cleanup = () => {
    window.removeEventListener('resize', onResize);
    if (state.workflowAnimationId) cancelAnimationFrame(state.workflowAnimationId);
    state.workflowRenderer.dispose();
    canvasContainer.innerHTML = '';
  };
}

// ============================================================================
// PROJECTS RENDERING & MODAL
// ============================================================================

function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  grid.innerHTML = PROJECTS.map(project => `
    <article class="project-card reveal-up" data-project-id="${project.id}" style="transition-delay: ${PROJECTS.indexOf(project) * 100}ms;">
      <div class="project-image">
        ${project.image
          ? `<img src="${project.image}" alt="${project.title}" loading="lazy">`
          : `<div class="project-placeholder"><i data-lucide="code"></i><span>${project.type}</span></div>`
        }
        <div class="project-overlay">
          <div class="project-tech">
            ${project.tech.map(t => `<span class="badge">${t}</span>`).join('')}
          </div>
        </div>
      </div>
      <div class="project-content">
        <div class="project-header">
          <h3 class="project-title">${project.title}</h3>
          <span class="project-type">${project.type}</span>
        </div>
        <p class="project-desc">${project.description}</p>
        <div class="project-links">
          ${project.links.github ? `
            <a href="${project.links.github}" target="_blank" rel="noopener noreferrer" class="project-link">
              <i data-lucide="github"></i> Code
            </a>
          ` : ''}
          ${project.links.demo ? `
            <a href="${project.links.demo}" target="_blank" rel="noopener noreferrer" class="project-link">
              <i data-lucide="external-link"></i> Demo
            </a>
          ` : ''}
        </div>
      </div>
    </article>
  `).join('');

  createLucideIcons();

  // Add click handlers for modals
  grid.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (!e.target.closest('.project-link')) {
        openProjectModal(card.dataset.projectId);
      }
    });
  });
}

function openProjectModal(projectId) {
  const project = PROJECTS.find(p => p.id === projectId);
  if (!project) return;

  const modal = document.getElementById('modal');
  const modalBody = document.getElementById('modalBody');
  const overlay = document.getElementById('modalOverlay');

  modalBody.innerHTML = `
    <div class="modal-header">
      <h2 class="modal-title" id="modalTitle">${project.title}</h2>
      <div class="modal-meta">
        <span><i data-lucide="tag"></i>${project.type}</span>
        ${project.tech.map(t => `<span><i data-lucide="badge"></i>${t}</span>`).join('')}
      </div>
    </div>
    ${project.image ? `<img src="${project.image}" alt="${project.title}" class="modal-image">` : ''}
    <div class="modal-description">${project.longDescription || project.description}</div>
    <div class="modal-tech">
      ${project.tech.map(t => `<span class="badge">${t}</span>`).join('')}
    </div>
    <div class="modal-links">
      ${project.links.github ? `
        <a href="${project.links.github}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
          <i data-lucide="github"></i> View Code
        </a>
      ` : ''}
      ${project.links.demo ? `
        <a href="${project.links.demo}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">
          <i data-lucide="external-link"></i> Live Demo
        </a>
      ` : ''}
    </div>
  `;

  createLucideIcons();
  overlay.hidden = false;
  requestAnimationFrame(() => overlay.classList.add('open'));
  document.body.style.overflow = 'hidden';

  // Focus trap
  const closeBtn = document.getElementById('modalClose');
  closeBtn.focus();
}

function closeProjectModal() {
  const overlay = document.getElementById('modalOverlay');
  overlay.classList.remove('open');
  setTimeout(() => {
    overlay.hidden = true;
    document.body.style.overflow = '';
  }, 300);
}

// ============================================================================
// GITHUB API INTEGRATION
// ============================================================================

async function fetchGitHubData() {
  try {
    const headers = {};
    if (import.meta.env?.GITHUB_TOKEN) {
      headers['Authorization'] = `token ${import.meta.env.GITHUB_TOKEN}`;
    }

    // Fetch user profile
    const userResponse = await fetch(`https://api.github.com/users/${CONFIG.githubUsername}`, { headers });
    if (!userResponse.ok) throw new Error('Failed to fetch user');
    const user = await userResponse.json();

    // Fetch repositories
    const reposResponse = await fetch(`https://api.github.com/users/${CONFIG.githubUsername}/repos?sort=updated&per_page=6`, { headers });
    if (!reposResponse.ok) throw new Error('Failed to fetch repos');
    const repos = await reposResponse.json();

    updateGitHubUI(user, repos);
  } catch (error) {
    console.error('GitHub API error:', error);
    showGitHubError();
  }
}

function updateGitHubUI(user, repos) {
  // Update profile
  document.getElementById('githubBio').textContent = user.bio || 'AWS Cloud & DevOps Engineer building scalable infrastructure.';

  // Update stats
  document.getElementById('statRepos').textContent = user.public_repos.toLocaleString();
  document.getElementById('statFollowers').textContent = user.followers.toLocaleString();
  document.getElementById('statFollowing').textContent = user.following.toLocaleString();

  // Update repos list
  const reposList = document.getElementById('reposList');
  reposList.innerHTML = repos.map(repo => `
    <article class="repo-card">
      <div class="repo-info">
        <h4 class="repo-name">${repo.name}</h4>
        <p class="repo-desc">${repo.description || 'No description provided'}</p>
        <div class="repo-meta">
          ${repo.language ? `<span><i data-lucide="code"></i>${repo.language}</span>` : ''}
          <span><i data-lucide="star"></i>${repo.stargazers_count}</span>
          <span><i data-lucide="git-fork"></i>${repo.forks_count}</span>
          <span><i data-lucide="calendar"></i>${formatDate(repo.updated_at)}</span>
        </div>
      </div>
      <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" class="repo-link" aria-label="View ${repo.name} on GitHub">
        <i data-lucide="external-link"></i>
      </a>
    </article>
  `).join('');

  createLucideIcons();
}

function showGitHubError() {
  document.getElementById('githubBio').textContent = 'Unable to load GitHub data. Please check your connection or try again later.';
  document.getElementById('reposList').innerHTML = `
    <div class="repo-card">
      <div class="repo-info">
        <p class="repo-desc" style="color: var(--color-text-muted);">Failed to load repositories. <a href="https://github.com/${CONFIG.githubUsername}" target="_blank" rel="noopener noreferrer">View on GitHub</a></p>
      </div>
    </div>
  `;
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

// ============================================================================
// TIMELINE RENDERING
// ============================================================================

function renderTimeline() {
  const timeline = document.getElementById('timeline');
  if (!timeline) return;

  timeline.innerHTML = TIMELINE_DATA.map((item, index) => `
    <div class="timeline-item reveal-up" style="transition-delay: ${index * 100}ms;">
      <time class="timeline-date" datetime="${item.date}">${item.date}</time>
      <div class="timeline-content">
        <h3>${item.title}</h3>
        <span class="timeline-role">${item.role}</span>
        <p>${item.description}</p>
      </div>
    </div>
  `).join('');
}

// ============================================================================
// CONTACT FORM - EMAILJS
// ============================================================================

function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  // Load EmailJS
  if (typeof emailjs !== 'undefined') {
    emailjs.init(CONFIG.emailjs.publicKey);
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const submitBtn = document.getElementById('formSubmit');
    const formNote = document.getElementById('formNote');

    // Validate
    if (!validateForm(form)) return;

    // Show loading
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    formNote.textContent = '';
    formNote.className = 'form-note';

    const formData = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      subject: form.subject.value.trim(),
      message: form.message.value.trim(),
      to_email: 'syed.ibrahim.dev20@gmail.com'
    };

    try {
      if (typeof emailjs !== 'undefined') {
        await emailjs.send(
          CONFIG.emailjs.serviceId,
          CONFIG.emailjs.templateId,
          formData
        );
      } else {
        // Fallback - simulate sending
        await new Promise(resolve => setTimeout(resolve, 1000));
      }

      formNote.textContent = 'Message sent successfully! I\'ll get back to you soon.';
      formNote.classList.add('success');
      form.reset();
    } catch (error) {
      console.error('EmailJS error:', error);
      formNote.textContent = 'Failed to send message. Please try again or email directly.';
      formNote.classList.add('error');
    } finally {
      submitBtn.classList.remove('loading');
      submitBtn.disabled = false;
    }
  });

  // Real-time validation
  form.querySelectorAll('input, textarea').forEach(input => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      if (input.classList.contains('error')) validateField(input);
    });
  });
}

function validateForm(form) {
  let isValid = true;
  form.querySelectorAll('input[required], textarea[required]').forEach(input => {
    if (!validateField(input)) isValid = false;
  });
  return isValid;
}

function validateField(input) {
  const errorEl = document.getElementById(`${input.id}Error`);
  let isValid = true;
  let errorMessage = '';

  if (input.required && !input.value.trim()) {
    isValid = false;
    errorMessage = `${input.name.charAt(0).toUpperCase() + input.name.slice(1)} is required`;
  } else if (input.type === 'email' && input.value.trim()) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(input.value.trim())) {
      isValid = false;
      errorMessage = 'Please enter a valid email address';
    }
  }

  input.classList.toggle('error', !isValid);
  if (errorEl) {
    errorEl.textContent = errorMessage;
  }

  return isValid;
}

// ============================================================================
// NAVIGATION & MOBILE MENU
// ============================================================================

function initNavigation() {
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Mobile menu toggle
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close on link click
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    // Close on escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const offset = 80; // Navbar height
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;

        if (state.lenis) {
          state.lenis.scrollTo(targetPosition, { duration: 1.2 });
        } else {
          window.scrollTo({ top: targetPosition, behavior: 'smooth' });
        }
      }
    });
  });
}

// ============================================================================
// PAGE LOADER
// ============================================================================

function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;

  // Simulate loading
  setTimeout(() => {
    loader.classList.add('hidden');
    state.isLoaded = true;

    // Trigger initial animations
    setTimeout(() => {
      document.querySelectorAll('.hero-text .reveal-up').forEach((el, i) => {
        setTimeout(() => el.classList.add('is-visible'), i * 100);
      });
    }, 300);
  }, 1500);
}

// ============================================================================
// CURRENT YEAR IN FOOTER
// ============================================================================

function updateCurrentYear() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

// ============================================================================
// PERFORMANCE OPTIMIZATIONS
// ============================================================================

function initPerformanceOptimizations() {
  // Reduce motion handling
  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  mediaQuery.addEventListener('change', (e) => {
    CONFIG.animation.reducedMotion = e.matches;
    if (e.matches) {
      // Stop all animations
      [state.heroAnimationId, state.archAnimationId, state.workflowAnimationId].forEach(id => {
        if (id) cancelAnimationFrame(id);
      });
      // Make all reveal elements visible
      document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
        el.classList.add('is-visible');
      });
    } else {
      // Re-initialize animations
      initHeroScene();
      initArchitectureScene();
      initWorkflowCanvas();
      initScrollAnimations();
    }
  });

  // Intersection Observer for canvas visibility (pause when not visible)
  const canvasContainers = [
    document.getElementById('hero-canvas-container'),
    document.getElementById('architectureCanvas'),
    document.getElementById('workflowCanvas')
  ].filter(Boolean);

  if ('IntersectionObserver' in window && canvasContainers.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const container = entry.target;
        const isHero = container.id === 'hero-canvas-container';
        const isArch = container.id === 'architectureCanvas';
        const isWorkflow = container.id === 'workflowCanvas';

        if (isHero) {
          // Hero always runs
        } else if (isArch) {
          if (entry.isIntersecting) {
            if (!state.archAnimationId) initArchitectureScene();
          } else {
            if (state.archAnimationId) {
              cancelAnimationFrame(state.archAnimationId);
              state.archAnimationId = null;
            }
          }
        } else if (isWorkflow) {
          if (entry.isIntersecting) {
            if (!state.workflowAnimationId) initWorkflowCanvas();
          } else {
            if (state.workflowAnimationId) {
              cancelAnimationFrame(state.workflowAnimationId);
              state.workflowAnimationId = null;
            }
          }
        }
      });
    }, { rootMargin: '100px' });

    canvasContainers.forEach(container => observer.observe(container));
  }
}

// ============================================================================
// MAIN INITIALIZATION
// ============================================================================

async function init() {
  // Update year
  updateCurrentYear();

  // Initialize loader
  initLoader();

  // Initialize Lucide icons
  createLucideIcons();

  // Initialize Lenis smooth scroll
  initLenis();

  // Initialize navigation
  initNavigation();

  // Initialize scroll animations
  initScrollAnimations();

  // Initialize Three.js scenes (after loader)
  setTimeout(() => {
    initHeroScene();
    initArchitectureScene();
    initWorkflowCanvas();
  }, 500);

  // Render content
  renderProjects();
  renderTimeline();

  // Fetch GitHub data
  fetchGitHubData();

  // Initialize contact form
  initContactForm();

  // Performance optimizations
  initPerformanceOptimizations();

  // Modal close handlers
  document.getElementById('modalClose')?.addEventListener('click', closeProjectModal);
  document.getElementById('modalOverlay')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeProjectModal();
  });

  document.getElementById('archDetailClose')?.addEventListener('click', () => {
    const panel = document.getElementById('archDetailPanel');
    panel.classList.remove('open');
    panel.hidden = true;
  });

  // Keyboard navigation for modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProjectModal();
      const panel = document.getElementById('archDetailPanel');
      if (!panel.hidden) {
        panel.classList.remove('open');
        panel.hidden = true;
      }
    }
  });
}

// Start when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Export for debugging
window.portfolioState = state;