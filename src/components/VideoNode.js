import * as THREE from 'three'

export class VideoNode {
    constructor(video, color) {
        this.video = video
        this.color = new THREE.Color(color)
        this.mesh = this.createMesh()
    }

    createMesh() {
        const geometry = new THREE.SphereGeometry(1.5, 32, 32)
        const material = new THREE.MeshStandardMaterial({
            color: this.color,
            emissive: this.color,
            emissiveIntensity: 0.5,
            transparent: true,
            opacity: 0.8
        })

        const mesh = new THREE.Mesh(geometry, material)

        // Add glow ring
        const ringGeom = new THREE.RingGeometry(1.8, 2.2, 32)
        const ringMat = new THREE.MeshBasicMaterial({
            color: this.color,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.3
        })
        const ring = new THREE.Mesh(ringGeom, ringMat)
        mesh.add(ring)
        this.ring = ring

        return mesh
    }

    update(time) {
        // Breathing animation
        const scale = 1 + Math.sin(time * 2 + this.video.id) * 0.05
        this.mesh.scale.set(scale, scale, scale)
        this.ring.rotation.z += 0.01

        // Face camera (if needed, or fixed tilt)
    }
}
