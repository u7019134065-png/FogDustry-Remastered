// Periodic generator behaviors are kept here so the content files stay declarative.
var tick = 0;
var loaded = false;
var blocks = {};
var statuses = {};

function getBlock(name){
    return Vars.content.getByName(ContentType.block, "fogdustry-" + name);
}

function getStatus(name){
    return Vars.content.getByName(ContentType.status, "fogdustry-" + name);
}

function ensureContent(){
    if(loaded) return true;

    blocks.fusionCore = getBlock("fusion-core");
    blocks.fogSiphon = getBlock("fog-siphon");
    blocks.healingDynamo = getBlock("healing-dynamo");
    blocks.overchargeNode = getBlock("overcharge-node");
    blocks.stormCaller = getBlock("storm-caller");
    blocks.aegisProjector = getBlock("aegis-projector");
    blocks.repairPylon = getBlock("repair-pylon");
    blocks.cryoEngine = getBlock("cryo-engine");
    blocks.overpressureReactor = getBlock("overpressure-reactor");
    blocks.inspireBeacon = getBlock("inspire-beacon");
    blocks.plagueEmitter = getBlock("plague-emitter");
    blocks.gravityWell = getBlock("gravity-well");
    blocks.solarArray = getBlock("solar-array");
    blocks.phaseCapacitor = getBlock("phase-capacitor");
    blocks.emberForge = getBlock("ember-forge");

    statuses.sick = getStatus("sick");
    statuses.inspiration = getStatus("inspiration");
    statuses.depressia = getStatus("depressia");

    for(var key in blocks){
        if(blocks[key] == null) return false;
    }
    for(var key2 in statuses){
        if(statuses[key2] == null) return false;
    }

    loaded = true;
    return true;
}

function healNearbyBuildings(team, x, y, radius, amount){
    var r2 = radius * radius;
    Groups.build.each(function(b){
        if(b == null || b.team != team || b.damaged == null) return;
        if(Mathf.dst2(b.x, b.y, x, y) > r2) return;
        if(b.damaged()) b.heal(amount);
    });
}

function applyNearbyUnits(team, x, y, radius, status, duration, predicate){
    Units.nearby(team, x, y, radius, function(u){
        if(u == null) return;
        if(predicate != null && !predicate(u)) return;
        u.apply(status, duration);
    });
}

function applyNearbyEnemies(team, x, y, radius, status, duration){
    Units.nearbyEnemies(team, x, y, radius, function(u){
        if(u == null) return;
        u.apply(status, duration);
    });
}

var effects = {
    shock: newEffect(24, function(e){
        Draw.color(Color.white, Color.valueOf("ffb35e"), e.fin());
        Lines.stroke(e.fout() * 3);
        Lines.circle(e.x, e.y, e.fin() * 52);
    }),
    siphon: newEffect(20, function(e){
        Draw.color(Color.valueOf("7b6fa8"), Color.valueOf("b27c9d"), e.fin());
        Lines.stroke(e.fout() * 2);
        Lines.circle(e.x, e.y, e.fin() * 34);
    }),
    heal: newEffect(20, function(e){
        Draw.color(Color.valueOf("8ee0ff"), Color.white, e.fin());
        Lines.stroke(e.fout() * 2.2);
        Lines.circle(e.x, e.y, e.fin() * 28);
    }),
    storm: newEffect(18, function(e){
        Draw.color(Color.valueOf("86c9ff"), Color.white, e.fin());
        Lines.stroke(e.fout() * 1.8);
        Lines.circle(e.x, e.y, e.fin() * 26);
    }),
    cryo: newEffect(18, function(e){
        Draw.color(Color.valueOf("8edfff"), Color.white, e.fin());
        Lines.stroke(e.fout() * 2);
        Lines.circle(e.x, e.y, e.fin() * 30);
    }),
    plague: newEffect(18, function(e){
        Draw.color(Color.valueOf("b27c9d"), Color.valueOf("6d5c98"), e.fin());
        Lines.stroke(e.fout() * 2);
        Lines.circle(e.x, e.y, e.fin() * 32);
    }),
    gravity: newEffect(20, function(e){
        Draw.color(Color.valueOf("7d8cff"), Color.white, e.fin());
        Lines.stroke(e.fout() * 2);
        Lines.circle(e.x, e.y, e.fin() * 42);
    }),
    solar: newEffect(18, function(e){
        Draw.color(Color.valueOf("ffe27a"), Color.white, e.fin());
        Lines.stroke(e.fout() * 1.6);
        Lines.circle(e.x, e.y, e.fin() * 24);
    }),
    capacitor: newEffect(22, function(e){
        Draw.color(Color.valueOf("d8afff"), Color.white, e.fin());
        Lines.stroke(e.fout() * 2.4);
        Lines.circle(e.x, e.y, e.fin() * 38);
    }),
    ember: newEffect(20, function(e){
        Draw.color(Color.valueOf("ff8b55"), Color.valueOf("ffb35e"), e.fin());
        Lines.stroke(e.fout() * 2);
        Lines.circle(e.x, e.y, e.fin() * 30);
    })
};

var behaviorByName = {
    "fogdustry-fusion-core": function(b){
        if(tick % 80 !== 0) return;
        effects.shock.at(b.x, b.y);
        Damage.dynamicExplosion(b.x, b.y, 1, 1, 1, 96, false, true, b.team, Fx.impactReactorExplosion, 18);
        Damage.damage(b.team, b.x, b.y, 96, 260, true, true, true);
    },
    "fogdustry-fog-siphon": function(b){
        if(tick % 40 !== 0) return;
        effects.siphon.at(b.x, b.y);
        applyNearbyEnemies(b.team, b.x, b.y, 72, statuses.sick, 180);
    },
    "fogdustry-healing-dynamo": function(b){
        if(tick % 20 !== 0) return;
        effects.heal.at(b.x, b.y);
        Units.nearby(b.team, b.x, b.y, 72, function(u){
            if(u != null) u.heal(3.5);
        });
    },
    "fogdustry-overcharge-node": function(b){
        if(tick % 80 !== 0) return;
        effects.heal.at(b.x, b.y);
        applyNearbyUnits(b.team, b.x, b.y, 78, statuses.inspiration, 150);
    },
    "fogdustry-storm-caller": function(b){
        if(tick % 60 !== 0) return;
        effects.storm.at(b.x, b.y);
        Units.nearbyEnemies(b.team, b.x, b.y, 120, function(u){
            if(u == null) return;
            Lightning.create(b.team, Color.valueOf("86c9ff"), 35, u.x, u.y, Mathf.random(360), 10 + Mathf.random(8));
        });
    },
    "fogdustry-aegis-projector": function(b){
        if(tick % 40 !== 0) return;
        effects.heal.at(b.x, b.y);
        healNearbyBuildings(b.team, b.x, b.y, 88, 10);
    },
    "fogdustry-repair-pylon": function(b){
        if(tick % 80 !== 0) return;
        effects.heal.at(b.x, b.y);
        healNearbyBuildings(b.team, b.x, b.y, 64, 28);
    },
    "fogdustry-cryo-engine": function(b){
        if(tick % 40 !== 0) return;
        effects.cryo.at(b.x, b.y);
        applyNearbyEnemies(b.team, b.x, b.y, 70, statuses.sick, 120);
        var tile = Vars.world.tileWorld(b.x + Mathf.range(8), b.y + Mathf.range(8));
        if(tile != null) Puddles.deposit(tile, Liquids.cryofluid, 20);
    },
    "fogdustry-overpressure-reactor": function(b){
        if(tick % 120 !== 0) return;
        effects.shock.at(b.x, b.y);
        Damage.dynamicExplosion(b.x, b.y, 1, 1, 1, 110, false, true, b.team, Fx.reactorExplosion, 22);
        Damage.damage(b.team, b.x, b.y, 110, 420, true, true, true);
    },
    "fogdustry-inspire-beacon": function(b){
        if(tick % 120 !== 0) return;
        effects.solar.at(b.x, b.y);
        applyNearbyUnits(b.team, b.x, b.y, 132, statuses.inspiration, 240);
    },
    "fogdustry-plague-emitter": function(b){
        if(tick % 40 !== 0) return;
        effects.plague.at(b.x, b.y);
        applyNearbyEnemies(b.team, b.x, b.y, 76, statuses.depressia, 240);
    },
    "fogdustry-gravity-well": function(b){
        if(tick % 20 !== 0) return;
        effects.gravity.at(b.x, b.y);
        Units.nearbyEnemies(b.team, b.x, b.y, 110, function(u){
            if(u == null) return;
            var dx = b.x - u.x;
            var dy = b.y - u.y;
            u.vel().add(dx * 0.0009, dy * 0.0009);
        });
    },
    "fogdustry-solar-array": function(b){
        if(tick % 40 !== 0) return;
        effects.solar.at(b.x, b.y);
        b.heal(1.5);
        healNearbyBuildings(b.team, b.x, b.y, 52, 4);
    },
    "fogdustry-phase-capacitor": function(b){
        if(tick % 160 !== 0) return;
        effects.capacitor.at(b.x, b.y);
        healNearbyBuildings(b.team, b.x, b.y, 84, 20);
        Units.nearby(b.team, b.x, b.y, 84, function(u){
            if(u != null) u.heal(4);
        });
    },
    "fogdustry-ember-forge": function(b){
        if(tick % 40 !== 0) return;
        effects.ember.at(b.x, b.y);
        Damage.createIncend(b.x, b.y, 84, 18);
        Units.nearbyEnemies(b.team, b.x, b.y, 84, function(u){
            if(u == null) return;
            u.apply(StatusEffects.burning, 180);
        });
    }
};

Events.on(Trigger.update, function(){
    if(!Vars.state.isPlaying()) return;
    tick++;
    if(tick % 20 !== 0) return;
    if(!ensureContent()) return;

    Groups.build.each(function(b){
        if(b == null || b.block == null) return;
        var behavior = behaviorByName[b.block.name];
        if(behavior != null) behavior(b);
    });
});
