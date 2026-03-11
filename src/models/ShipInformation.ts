import { Model } from '@nozbe/watermelondb';
import { field, relation } from '@nozbe/watermelondb/decorators';
import Journey from "@/src/models/Journey";

export default class ShipInformation extends Model {
    static table = 'ship_information';

    static associations = {
        journeys: { type: 'belongs_to' as const, key: 'journey_id' },
    };

    @field('length_overall') lengthOverall!: number;
    @field('breadth') breadth!: number;
    @field('depth') depth!: number;
    @field('summer_draft') summerDraft!: number;
    @field('summer_freeboard') summerFreeboard!: number;
    @field('gross_tonnage') grossTonnage!: number;
    @field('deadweight') deadweight!: number;
    @field('light_displacement') lightDisplacement!: number;
    @field('fresh_water_allowance') freshWaterAllowance!: number;
    @field('immersion_at_load_draft') immersionAtLoadDraft!: number;
    @field('trimming_moment') trimmingMoment!: number;
    @field('grain_liquid_capacity') grainLiquidCapacity!: number;
    @field('synthetic_fibre_mooring_ropes') syntheticFibreMooringRopes!: number;
    @field('wires_mooring_ropes') wiresMooringRopes!: number;
    @field('towing_spring_mooring_ropes') towingSpringMooringRopes!: number;
    @field('fire_wire_mooring_ropes') fireWireMooringRopes!: number;
    @field('lifeboats') lifeboats!: number;
    @field('life_rafts') lifeRafts!: number;
    @field('capacity_per_boat') capacityPerBoat!: number;
    @field('capacity_per_life_raft') capacityPerLifeRaft!: number;
    @field('lifebuoys') lifebuoys!: number;
    @field('survival_suits') survivalSuits!: number;
    @field('water_extinguishers_count') waterExtinguishersCount!: number;
    @field('water_extinguishers_volume') waterExtinguishersVolume!: number;
    @field('foam_extinguishers_count') foamExtinguishersCount!: number;
    @field('foam_extinguishers_volume') foamExtinguishersVolume!: number;
    @field('dry_powder_extinguishers_count') dryPowderExtinguishersCount!: number;
    @field('dry_powder_extinguishers_volume') dryPowderExtinguishersVolume!: number;
    @field('co2_extinguishers_count') co2ExtinguishersCount!: number;
    @field('co2_extinguishers_volume') co2ExtinguishersVolume!: number;
    @field('fire_hoses_count') fireHosesCount!: number;
    @field('fire_hoses_diameter') fireHosesDiameter!: number;
    @field('breathing_apparatus') breathingApparatus!: number;
    @field('fire_fighters_outfit') fireFightersOutfit!: number;
    @field('derricks_cranes') derricksCranes!: number;
    @field('winches') winches!: string;
    @field('other_cargo_equipment') otherCargoEquipment!: string;
    @field('ballast_tanks') ballastTanks!: number;
    @field('cargo_tanks') cargoTanks!: number;
    @field('cargo_pumps') cargoPumps!: number;
    @field('pipelines') pipelines!: string;
    @field('anchor_port') anchorPort!: number;
    @field('anchor_starboard') anchorStarboard!: number;
    @field('anchor_spare') anchorSpare!: number;
    @field('cable_diameter') cableDiameter!: number;
    @field('cable_length') cableLength!: number;
    @field('nav_log') navLog!: string;
    @field('nav_epirb_count') navEpirbCount!: number;
    @field('nav_magnetic_compass_count') navMagneticCompassCount!: number;
    @field('nav_magnetic_compass_type') navMagneticCompassType!: string;
    @field('nav_gyro_compass_count') navGyroCompassCount!: number;
    @field('nav_gyro_compass_type') navGyroCompassType!: string;
    @field('nav_autopilot_type') navAutopilotType!: string;
    @field('nav_radar_count') navRadarCount!: number;
    @field('nav_radar_type') navRadarType!: string;
    @field('nav_ecdis_count') navEcdisCount!: number;
    @field('nav_ecdis_type') navEcdisType!: string;
    @field('nav_echo_sounder_count') navEchoSounderCount!: number;
    @field('nav_echo_sounder_type') navEchoSounderType!: string;
    @field('nav_gps_count') navGpsCount!: number;
    @field('nav_gps_type') navGpsType!: string;
    @field('nav_integrated_nav_system') navIntegratedNavSystem!: string;
    @field('nav_dp_system') navDpSystem!: string;
    @field('nav_satcom_count') navSatcomCount!: number;
    @field('nav_satcom_type') navSatcomType!: string;
    @field('nav_gmdss_type') navGmdssType!: string;
    @field('nav_other_equipment') navOtherEquipment!: string;
    @field('journey_id') journeyId!: string;

    @relation('journeys', 'journey_id') journey!: Journey;
}