// Pass the untouched GLTF scene just once. The returned updater follows
// the two swing-arm angles, so it also works with GSAP or custom easings.
export function bindLinkage(scene) {
  const sides = ['L', 'R'].map(id => {
    const hinge = scene.getObjectByName('Hinge' + id)
    const rod = scene.getObjectByName('Rod' + id)
    const piston = scene.getObjectByName('Piston' + id)
    if (!hinge || !rod || !piston) return null
    const dx = rod.position.x - hinge.position.x
    const dy = rod.position.y - hinge.position.y
    const initialX = rod.position.x - piston.position.x
    const initialY = rod.position.y - piston.position.y
    return () => {
      const a = hinge.rotation.z
      const c = Math.cos(a), s = Math.sin(a)
      rod.position.x = hinge.position.x + dx * c - dy * s
      rod.position.y = hinge.position.y + dx * s + dy * c
      const x = rod.position.x - piston.position.x
      const y = rod.position.y - piston.position.y
      // Signed angle between the original and current actuator endpoints.
      rod.rotation.z = piston.rotation.z = Math.atan2(
        initialX * y - initialY * x, initialX * x + initialY * y
      )
    }
  }).filter(Boolean)
  return () => { for (const sync of sides) sync() }
}
