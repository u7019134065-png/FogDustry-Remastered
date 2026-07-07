// Explosive units share one death handler so their effects stay consistent.
const explosions = {
    airshipfog: { radius: 50 * 8, damage: 1500, fire: 30, effect: Fx.impactReactorExplosion, flashes: 24 },
    fogbomb: { radius: 20 * 8, damage: 500, fire: 12, effect: Fx.dynamicExplosion, flashes: 12 }
};

Events.on(UnitDestroyEvent, e => {
    const unit = e.unit;
    if(unit == null || unit.type == null) return;
    // Modded content names are prefixed (e.g. "fogdustry-airshipfog"); match the short name too.
    const fullName = unit.type.name;
    const shortName = fullName.substring(fullName.lastIndexOf("-") + 1);
    const spec = explosions[shortName] || explosions[fullName];
    if(spec == null) return;

    // FogBomb is the smaller blast; AirshipFog keeps the original huge one.
    Damage.dynamicExplosion(unit.x, unit.y, 1, 1, 1, spec.radius, false, true, unit.team, spec.effect, spec.flashes);
    Damage.damage(unit.team, unit.x, unit.y, spec.radius, spec.damage, true, true, true);
    Damage.createIncend(unit.x, unit.y, spec.radius, spec.fire);
});
