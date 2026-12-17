// ============================================================================
// 1. HISTORICAL BANNED & RESTRICTED CARDS DATABASE (2021 - 2026)
// ============================================================================
const historicalAnnouncements = [
    // --- 2021 ---
    { card: "Drone of Brutality (All Colors)", format: "Classic Constructed", status: "Banned", date: "2021-03-26", notes: "First ban in Flesh and Blood history. Violated the 'Every Card Counts' design tenet by looping infinitely in fatigue games." },
    { card: "Drone of Brutality (All Colors)", format: "Blitz", status: "Banned", date: "2021-03-26", notes: "Banned alongside Classic Constructed to prevent recursive fatigue loops." },
    { card: "Seeds of Agony (All Colors)", format: "Classic Constructed", status: "Banned", date: "2021-09-24", notes: "Curbed Chane, Bound by Shadow's overwhelming consistency and Soul Shackle velocity." },
    { card: "Seeds of Agony (All Colors)", format: "Blitz", status: "Banned", date: "2021-09-24", notes: "Removed to rein in Chane's dominance ahead of Skirmish Season 3." },
    { card: "Duskblade", format: "Classic Constructed", status: "Banned", date: "2021-09-24", notes: "Pre-emptive ban; snowballing +1 attack counters created uninteractive play patterns." },

    // --- 2022 ---
    { card: "Ball Lightning (All Colors)", format: "Classic Constructed", status: "Banned", date: "2022-01-17", notes: "Removed excessive zero-cost go-again burst damage from Briar and Lexi." },
    { card: "Plunder Run (All Colors)", format: "Classic Constructed", status: "Banned", date: "2022-01-17", notes: "Too efficient as a generic +3 power and card draw engine in aggressive decks." },
    { card: "Ball Lightning (All Colors)", format: "Blitz", status: "Banned", date: "2022-01-17", notes: "Curbed explosive turn-one kills in Blitz." },
    { card: "Duskblade", format: "Blitz", status: "Banned", date: "2022-01-17", notes: "Joined Classic Constructed on the ban list to prevent snowballed weapon damage." },
    { card: "Awakening", format: "Classic Constructed", status: "Banned", date: "2022-05-02", notes: "Enabled unfair life-swing turns and free-cost tutoring in Bravo, Star of the Show." },
    { card: "Autumn's Touch (All Colors)", format: "Classic Constructed", status: "Suspended", date: "2022-05-02", notes: "Suspended until Bravo, Star of the Show attained Living Legend." },
    { card: "Bloodsheath Skeleta", format: "Classic Constructed", status: "Suspended", date: "2022-05-02", notes: "Suspended until Viserai, Rune Blood attained Living Legend due to combo turns." },
    { card: "Seeds of Agony (All Colors)", format: "Classic Constructed", status: "Suspended", date: "2022-05-02", notes: "Moved from Banned to Suspended until Chane, Bound by Shadow attained Living Legend." },
    { card: "Awakening", format: "Blitz", status: "Banned", date: "2022-05-02", notes: "Banned in Blitz for enabling huge life-deficit blowouts." },
    { card: "Heartened Cross Strap", format: "Blitz", status: "Banned", date: "2022-05-02", notes: "Free generic 2-resource burst enabled too many turn 1-2 Blitz kills." },
    { card: "Sonata Arcanix", format: "Blitz", status: "Suspended", date: "2022-05-02", notes: "Suspended following Skirmish Season 4 combo dominance." },
    { card: "Stir the Aetherwinds (All Colors)", format: "Blitz", status: "Suspended", date: "2022-05-02", notes: "Temporarily suspended to slow down Kano burst turns." },
    { card: "Stubby Hammerers", format: "Blitz", status: "Banned", date: "2022-06-24", notes: "Pre-emptively banned to stop decks from consistently killing within the first 3 turns." },
    { card: "Autumn's Touch (All Colors)", format: "Classic Constructed", status: "Unbanned", date: "2022-06-24", notes: "Unsuspended upon Bravo, Star of the Show attaining Living Legend status." },
    { card: "Seeds of Agony (All Colors)", format: "Classic Constructed", status: "Unbanned", date: "2022-06-24", notes: "Unsuspended upon Chane, Bound by Shadow attaining Living Legend status." },
    { card: "Crown of Seeds", format: "Blitz", status: "Suspended", date: "2022-07-01", notes: "Suspended to curb Oldhim's defensive dominance in Blitz." },
    { card: "Ball Lightning (All Colors)", format: "Commoner", status: "Banned", date: "2022-07-01", notes: "First Commoner ban; made aggro decks far too fast for the format." },
    { card: "Belittle (All Colors)", format: "Commoner", status: "Banned", date: "2022-07-01", notes: "Banned in Commoner for excessive consistency and resource efficiency." },
    { card: "Stir the Aetherwinds (All Colors)", format: "Blitz", status: "Banned", date: "2022-08-30", notes: "Moved from Suspended to permanently Banned in Blitz." },
    { card: "Snapback (All Colors)", format: "Blitz", status: "Banned", date: "2022-08-30", notes: "Moved from Suspended to Banned to curb instant-speed Wizard lethality." },
    { card: "Pulse of Isenloft", format: "Classic Constructed", status: "Banned", date: "2022-10-07", notes: "Actively managed Oldhim and Lexi disruption power prior to World Championship." },
    { card: "Bloodsheath Skeleta", format: "Blitz", status: "Banned", date: "2022-10-07", notes: "Generated too many free resources alongside Vexing Quillhand." },
    { card: "Mask of the Pouncing Lynx", format: "Blitz", status: "Banned", date: "2022-10-07", notes: "Enabled overly consistent turn-one Ninja lethal chains." },
    { card: "Storm Striders", format: "Blitz", status: "Suspended", date: "2022-10-07", notes: "Temporarily suspended to test Wizard power levels." },
    { card: "Sonata Arcanix", format: "Blitz", status: "Unbanned", date: "2022-10-07", notes: "Unsuspended in Blitz after Bloodsheath Skeleta was banned." },
    { card: "Yorick, Weaver of Tales", format: "Ultimate Pit Fight", status: "Banned", date: "2022-10-07", notes: "Banned in official UPF events only (still encouraged for casual social pods)." },
    { card: "Aether Wildfire", format: "Blitz", status: "Banned", date: "2022-11-11", notes: "Banned so Storm Striders could safely return without enabling effortless OTKs." },
    { card: "Aether Icevein (All Colors)", format: "Blitz", status: "Suspended", date: "2022-11-11", notes: "Suspended to check Iyslander's disruption ceiling." },
    { card: "Hypothermia", format: "Blitz", status: "Suspended", date: "2022-11-11", notes: "Suspended until young Iyslander attained Living Legend." },
    { card: "Storm Striders", format: "Blitz", status: "Unbanned", date: "2022-11-11", notes: "Returned to Blitz legality alongside the Aether Wildfire ban." },

    // --- 2023 ---
    { card: "Belittle (All Colors)", format: "Classic Constructed", status: "Banned", date: "2023-01-30", notes: "Dominated go-wide decks (Fai, Briar, Viserai) across Pro Tours New Jersey and Lille." },
    { card: "Winter's Wail", format: "Classic Constructed", status: "Banned", date: "2023-01-30", notes: "Too strong as a one-handed Guardian weapon paired with Buckler/Crown of Seeds." },
    { card: "Amulet of Ice (All Colors)", format: "Classic Constructed", status: "Suspended", date: "2023-01-30", notes: "Suspended until Iyslander, Stormbind attained Living Legend." },
    { card: "Hypothermia", format: "Classic Constructed", status: "Suspended", date: "2023-01-30", notes: "Suspended until Iyslander, Stormbind attained Living Legend." },
    { card: "Drone of Brutality (All Colors)", format: "Blitz", status: "Unbanned", date: "2023-05-05", notes: "Experimental unban in Blitz two years after its original ban." },
    { card: "Aether Icevein (All Colors)", format: "Blitz", status: "Unbanned", date: "2023-05-05", notes: "Unsuspended after Iyslander reached Living Legend in Blitz." },
    { card: "Crown of Seeds", format: "Blitz", status: "Unbanned", date: "2023-05-05", notes: "Unsuspended after Oldhim reached Living Legend in Blitz." },
    { card: "Hypothermia", format: "Blitz", status: "Unbanned", date: "2023-05-05", notes: "Unsuspended after Iyslander reached Living Legend in Blitz." },
    { card: "Go Bananas", format: "Ultimate Pit Fight", status: "Banned", date: "2023-05-05", notes: "Banned in official UPF events only due to logistical chaos." },
    { card: "Bull's Eye Bracers", format: "Classic Constructed", status: "Banned", date: "2023-07-07", notes: "Curbed Lexi, Livewire's post-Outsiders dominance." },
    { card: "Pulse of Isenloft", format: "Classic Constructed", status: "Unbanned", date: "2023-07-07", notes: "Unbanned in Classic Constructed following Oldhim's ascension to Living Legend." },
    { card: "Bloodsheath Skeleta", format: "Classic Constructed", status: "Banned", date: "2023-07-07", notes: "Converted from Suspended to permanently Banned in Classic Constructed." },
    { card: "Bull's Eye Bracers", format: "Classic Constructed", status: "Suspended", date: "2023-09-22", notes: "Reclassified from Banned to Suspended until Lexi, Livewire reached Living Legend." },
    { card: "Bull's Eye Bracers", format: "Classic Constructed", status: "Unbanned", date: "2023-11-06", notes: "Returned to legal play once Lexi, Livewire attained Living Legend." },
    { card: "Soul Reaping", format: "Blitz", status: "Suspended", date: "2023-11-06", notes: "Suspended in Blitz until young Chane attained Living Legend." },
    { card: "Aether Wildfire", format: "Blitz", status: "Unbanned", date: "2023-12-22", notes: "Unbanned in Blitz as part of LSS ending the Suspended category." },
    { card: "Stir the Aetherwinds (All Colors)", format: "Blitz", status: "Unbanned", date: "2023-12-22", notes: "Returned to Blitz legality following Wizard metagame shifts." },
    { card: "Stubby Hammerers", format: "Classic Constructed", status: "Banned", date: "2023-12-22", notes: "Banned in CC to reduce explosive zero-cost go-wide turns." },
    { card: "Amulet of Ice (All Colors)", format: "Commoner", status: "Banned", date: "2023-12-22", notes: "Banned in Commoner to rein in Iyslander." },
    { card: "Awakening", format: "Living Legend", status: "Restricted", date: "2023-12-22", notes: "Inaugural Living Legend format restriction (1 copy per deck)." },
    { card: "Channel Lake Frigid (Blue)", format: "Living Legend", status: "Restricted", date: "2023-12-22", notes: "Restricted to 1 copy in Living Legend to balance Ice disruption." },
    { card: "Crippling Crush (Red)", format: "Living Legend", status: "Restricted", date: "2023-12-22", notes: "Restricted to 1 copy in Living Legend to curb Bravo, Star of the Show." },
    { card: "Hypothermia", format: "Living Legend", status: "Restricted", date: "2023-12-22", notes: "Restricted to 1 copy in Living Legend." },
    { card: "Oaken Old (Red)", format: "Living Legend", status: "Restricted", date: "2023-12-22", notes: "Restricted to 1 copy in Living Legend to reduce repetitive Guardian disruption." },
    { card: "Star Struck (Red)", format: "Living Legend", status: "Restricted", date: "2023-12-22", notes: "Restricted to 1 copy in Living Legend." },
    { card: "Warmonger's Diplomacy (Blue)", format: "Living Legend", status: "Restricted", date: "2023-12-22", notes: "Restricted to 1 copy in Living Legend." },

    // --- 2024 ---
    { card: "Berserk (Yellow)", format: "Classic Constructed", status: "Banned", date: "2024-03-25", notes: "Pre-emptively banned to prevent deterministic Brute deck-cycling loops." },
    { card: "Crown of Seeds", format: "Classic Constructed", status: "Banned", date: "2024-03-25", notes: "Moved to the Classic Constructed banned list to cement its home in Living Legend." },
    { card: "Berserk (Yellow)", format: "Blitz", status: "Banned", date: "2024-03-25", notes: "Banned in Blitz for non-interactive Brute combo turns." },
    { card: "Bonds of Ancestry (Yellow, Blue)", format: "Classic Constructed", status: "Banned", date: "2024-07-08", notes: "First color-specific ban in FaB history, curbing Zen's transcendent combo chains." },
    { card: "Channel Lake Frigid (Blue)", format: "Living Legend", status: "Unrestricted", date: "2024-07-08", notes: "Unrestricted in Living Legend to give Iyslander more competitive tools." },
    { card: "Crown of Seeds", format: "Blitz", status: "Banned", date: "2024-07-08", notes: "Re-banned in Blitz to improve format pace and play experience." },
    { card: "Aether Wildfire", format: "Blitz", status: "Banned", date: "2024-07-08", notes: "Re-banned ahead of Rosetta Wizard releases due to instant lethal scaling." },
    { card: "Aether Flare (All Colors)", format: "Blitz", status: "Banned", date: "2024-07-08", notes: "Banned alongside Aether Wildfire to prevent non-games in Blitz." },
    { card: "Art of War", format: "Classic Constructed", status: "Banned", date: "2024-09-09", notes: "Part of the 5th Anniversary Design Principles overhaul removing root-cause card-draw/overlap engines." },
    { card: "Bonds of Ancestry (Red)", format: "Classic Constructed", status: "Banned", date: "2024-09-09", notes: "Completed the full-cycle ban of Bonds of Ancestry in CC." },
    { card: "Cash In", format: "Classic Constructed", status: "Banned", date: "2024-09-09", notes: "Banned to limit free draw-2 engines as Gold token generation expanded." },
    { card: "Orihon of Mystic Tenets", format: "Classic Constructed", status: "Banned", date: "2024-09-09", notes: "Removed excessive Mystic transcendence card advantage." },
    { card: "Tome of Aetherwind", format: "Classic Constructed", status: "Banned", date: "2024-09-09", notes: "Part of the 'Great Book Burning' removing unconditional draw-2 Tomes." },
    { card: "Tome of Divinity", format: "Classic Constructed", status: "Banned", date: "2024-09-09", notes: "Banned to eliminate explosive Light draw-2 chains." },
    { card: "Tome of Fyendal", format: "Classic Constructed", status: "Banned", date: "2024-09-09", notes: "Removed generic lifegain + draw-2 snowballing." },
    { card: "Tome of Firebrand", format: "Classic Constructed", status: "Banned", date: "2024-09-09", notes: "Pre-emptively banned as the Draconic card pool continued to grow." },
    { card: "Art of War", format: "Blitz", status: "Banned", date: "2024-09-09", notes: "Banned in Blitz under the September 2024 Design Principles update." },
    { card: "Bonds of Ancestry (All Colors)", format: "Blitz", status: "Banned", date: "2024-09-09", notes: "Banned in Blitz under the September 2024 Design Principles update." },
    { card: "Cash In", format: "Blitz", status: "Banned", date: "2024-09-09", notes: "Banned in Blitz under the September 2024 Design Principles update." },
    { card: "Orihon of Mystic Tenets", format: "Blitz", status: "Banned", date: "2024-09-09", notes: "Banned in Blitz under the September 2024 Design Principles update." },
    { card: "Tome of Aetherwind", format: "Blitz", status: "Banned", date: "2024-09-09", notes: "Banned in Blitz under the September 2024 Design Principles update." },
    { card: "Tome of Divinity", format: "Blitz", status: "Banned", date: "2024-09-09", notes: "Banned in Blitz under the September 2024 Design Principles update." },
    { card: "Tome of Fyendal", format: "Blitz", status: "Banned", date: "2024-09-09", notes: "Banned in Blitz under the September 2024 Design Principles update." },
    { card: "Tome of Firebrand", format: "Blitz", status: "Banned", date: "2024-09-09", notes: "Banned in Blitz under the September 2024 Design Principles update." },
    { card: "Bonds of Ancestry (All Colors)", format: "Living Legend", status: "Restricted", date: "2024-09-09", notes: "Restricted to 1 copy in Living Legend." },
    { card: "Kraken's Aethervein", format: "Living Legend", status: "Banned", date: "2024-10-04", notes: "First card ever banned in Living Legend; ended Iyslander's massive card-draw loops with Rosetta cards." },
    { card: "High Octane", format: "Classic Constructed", status: "Banned", date: "2024-11-11", notes: "Curbed Dash I/O's overwhelming action-point generation." },
    { card: "Count Your Blessings (Blue)", format: "Classic Constructed", status: "Banned", date: "2024-11-11", notes: "Targeted fatigue-heavy Count Your Blessings decks causing 50-minute round time issues." },
    { card: "Belittle (All Colors)", format: "Blitz", status: "Banned", date: "2024-11-11", notes: "Banned in Blitz when Zen was un-retired via Blitz point adjustments." },
    { card: "Hadron Collider (All Colors)", format: "Blitz", status: "Banned", date: "2024-11-11", notes: "Prevented Data Doll from chaining top-deck equipment too reliably." },
    { card: "Open the Floodgates (All Colors)", format: "Living Legend", status: "Restricted", date: "2024-11-11", notes: "Restricted to 1 copy in Living Legend to rein in Kano." },
    { card: "Star Struck (Red)", format: "Living Legend", status: "Unrestricted", date: "2024-11-11", notes: "Unrestricted in Living Legend to give Bravo full access to his specialization." },
    { card: "Aether Ironweave", format: "Commoner", status: "Banned", date: "2024-11-11", notes: "Banned in Commoner to weaken Chane's dominant resource generation." },

    // --- 2025 ---
    { card: "Traverse the Universe", format: "Blitz", status: "Banned", date: "2025-03-04", notes: "Curbed Mystic heroes' consistency in Blitz." },
    { card: "Zephyr Needle", format: "Blitz", status: "Banned", date: "2025-03-04", notes: "Retrieve effects negated the weapon's self-destruct downside." },
    { card: "Crown of Seeds", format: "Blitz", status: "Unbanned", date: "2025-03-04", notes: "Experimental unban in Blitz ahead of Skirmish Season 11." },
    { card: "Electromagnetic Somersault (All Colors)", format: "Living Legend", status: "Restricted", date: "2025-03-04", notes: "Restricted to 1 copy in Living Legend to check Bravo, Star of the Show." },
    { card: "Rosetta Thorn", format: "Commoner", status: "Banned", date: "2025-03-04", notes: "Banned in Commoner due to overwhelming Runeblade weapon efficiency." },
    { card: "Waning Moon", format: "Commoner", status: "Banned", date: "2025-03-04", notes: "Banned in Commoner to rein in Wizard end-of-turn lethality." },
    { card: "Zephyr Needle", format: "Commoner", status: "Banned", date: "2025-03-04", notes: "Banned in Commoner alongside Blitz." },
    { card: "Ball Lightning (All Colors)", format: "Commoner", status: "Unbanned", date: "2025-03-04", notes: "Unbanned in Commoner to shake up the format." },
    { card: "Count Your Blessings (Red, Yellow)", format: "Classic Constructed", status: "Banned", date: "2025-05-20", notes: "Banned the remaining colors of Count Your Blessings to eliminate repetitive fatigue play." },
    { card: "Germinate", format: "Classic Constructed", status: "Banned", date: "2025-05-20", notes: "Curbed Florian's pre-High Seas defensive and value ceiling." },
    { card: "Scepter of Pain", format: "Classic Constructed", status: "Banned", date: "2025-05-20", notes: "Reduced Viserai's consistent Runechant generation." },
    { card: "Bonds of Ancestry (Red)", format: "Classic Constructed", status: "Unbanned", date: "2025-05-20", notes: "Cautiously unbanned Red Bonds of Ancestry to support Ninja." },
    { card: "Channel Lightning Valley", format: "Blitz", status: "Banned", date: "2025-05-20", notes: "Curbed Lightning card-draw velocity in Blitz." },
    { card: "Count Your Blessings (All Colors)", format: "Blitz", status: "Banned", date: "2025-05-20", notes: "Removed slow lifegain stalling from Blitz." },
    { card: "Flicker Wisp", format: "Blitz", status: "Banned", date: "2025-05-20", notes: "Reduced instant-speed Wizard damage scaling." },
    { card: "Storm Striders", format: "Blitz", status: "Banned", date: "2025-05-20", notes: "Banned to let Wizards cool down in Blitz." },
    { card: "Carrion Husk", format: "Living Legend", status: "Banned", date: "2025-05-20", notes: "Banned in Living Legend to reduce Runeblade defensive efficiency." },
    { card: "Crown of Seeds", format: "Living Legend", status: "Banned", date: "2025-05-20", notes: "Banned in Living Legend to prevent endless fatigue loops." },
    { card: "Cull (All Colors)", format: "Living Legend", status: "Restricted", date: "2025-05-20", notes: "Restricted to 1 copy in Living Legend." },
    { card: "Deadwood Dirge (All Colors)", format: "Living Legend", status: "Restricted", date: "2025-05-20", notes: "Restricted to 1 copy in Living Legend to slow down Chane." },
    { card: "Succumb to Temptation (All Colors)", format: "Living Legend", status: "Restricted", date: "2025-05-20", notes: "Restricted to 1 copy in Living Legend." },
    { card: "Hypothermia", format: "Living Legend", status: "Unrestricted", date: "2025-05-20", notes: "Unrestricted in Living Legend." },
    { card: "Reality Refractor", format: "Commoner", status: "Banned", date: "2025-05-20", notes: "Banned in Commoner to balance Illusionist weapon utility." },
    { card: "Bonds of Agony", format: "Classic Constructed", status: "Banned", date: "2025-09-01", notes: "Created uncounterable defending dilemmas in Arakni, 5L!p3d 7hRu 7h3 cR4X." },
    { card: "Golden Tipple (Red, Yellow)", format: "Classic Constructed", status: "Banned", date: "2025-09-01", notes: "Curbed Gravy Bones' Gold generation and card velocity." },
    { card: "Plume of Evergrowth", format: "Classic Constructed", status: "Banned", date: "2025-09-01", notes: "Reduced Earth recursion efficiency." },
    { card: "Talk a Big Game (All Colors)", format: "Classic Constructed", status: "Banned", date: "2025-09-01", notes: "Pre-emptive ban ahead of Super Slam." },
    { card: "Germinate", format: "Classic Constructed", status: "Unbanned", date: "2025-09-01", notes: "Returned to Florian's card pool after meta shifts." },
    { card: "Talk a Big Game (All Colors)", format: "Blitz", status: "Banned", date: "2025-09-01", notes: "Pre-emptively banned in Blitz alongside Classic Constructed." },
    { card: "Deadwood Dirge (All Colors)", format: "Living Legend", status: "Unrestricted", date: "2025-09-01", notes: "Temporarily unrestricted to aid Viserai's Armory Deck." },
    { card: "Count Your Blessings (All Colors)", format: "Living Legend", status: "Restricted", date: "2025-10-06", notes: "Restricted to 1 copy in Living Legend ahead of Worlds." },
    { card: "Zephyr Needle", format: "Living Legend", status: "Banned", date: "2025-10-06", notes: "Banned in Living Legend due to extreme speed in aggressive Ninja/Assassin decks." },
    { card: "Warmonger's Diplomacy (Blue)", format: "Living Legend", status: "Unrestricted", date: "2025-10-06", notes: "Unrestricted to give decks counterplay against fast combo/aggro." },
    { card: "Deadwood Dirge (All Colors)", format: "Living Legend", status: "Restricted", date: "2025-10-28", notes: "Re-restricted to 1 copy in Living Legend before World Championship: Philadelphia." },
    { card: "Rosetta Thorn", format: "Living Legend", status: "Banned", date: "2025-10-28", notes: "Banned in Living Legend to curb Runeblade dominance at Worlds." },
    { card: "Brand with Cinderclaw (All Colors)", format: "Classic Constructed", status: "Banned", date: "2025-12-15", notes: "Curbed Draconic chain link consistency." },
    { card: "Chart the High Seas", format: "Classic Constructed", status: "Banned", date: "2025-12-15", notes: "Nerfed Gravy Bones' dominant run ahead of Road to Nationals." },
    { card: "Orb-Weaver Spinneret (Blue, Yellow)", format: "Classic Constructed", status: "Banned", date: "2025-12-15", notes: "Reduced Arakni's access to zero-cost Graphene Chelicera generators." },
    { card: "Rootbound Carapace (All Colors)", format: "Classic Constructed", status: "Banned", date: "2025-12-15", notes: "Curbed Decomposition consistency for Verdance and Florian." },
    { card: "Wrath of Retribution", format: "Classic Constructed", status: "Banned", date: "2025-12-15", notes: "Removed swingy one-of blowouts in Cindra decks." },

    // --- 2026 ---
    { card: "Aether Spindle", format: "Silver Age", status: "Banned", date: "2026-03-03", notes: "Seasonal Silver Age rotation ban to keep short-form FaB fresh." },
    { card: "Bracers of Belief", format: "Silver Age", status: "Banned", date: "2026-03-03", notes: "Seasonal Silver Age rotation ban." },
    { card: "Burn Up // Shock", format: "Silver Age", status: "Banned", date: "2026-03-03", notes: "Seasonal Silver Age rotation ban." },
    { card: "Lightning Press", format: "Silver Age", status: "Banned", date: "2026-03-03", notes: "Seasonal Silver Age rotation ban." },
    { card: "Sirens of Safe Harbor", format: "Silver Age", status: "Banned", date: "2026-03-03", notes: "Seasonal Silver Age rotation ban." },
    { card: "Steelblade Shunt", format: "Silver Age", status: "Banned", date: "2026-03-03", notes: "Seasonal Silver Age rotation ban." },
    { card: "Amulet of Ice (All Colors)", format: "Silver Age", status: "Unbanned", date: "2026-03-03", notes: "Seasonal Silver Age unban." },
    { card: "Rake the Embers", format: "Silver Age", status: "Unbanned", date: "2026-03-03", notes: "Seasonal Silver Age unban." },
    { card: "Rootbound Carapace (All Colors)", format: "Silver Age", status: "Unbanned", date: "2026-03-03", notes: "Seasonal Silver Age unban." },
    { card: "Rootbound Carapace (All Colors)", format: "Classic Constructed", status: "Unbanned", date: "2026-03-24", notes: "Unbanned in Classic Constructed ahead of Pro Tour: Yokohama." },
    { card: "Scepter of Pain", format: "Classic Constructed", status: "Unbanned", date: "2026-03-24", notes: "Unbanned after its primary Runeblade beneficiaries exited the format." },
    { card: "Channel Lightning Valley", format: "Classic Constructed", status: "Banned", date: "2026-05-29", notes: "Removed excessive Lightning card-draw velocity." },
    { card: "Electromagnetic Somersault (All Colors)", format: "Classic Constructed", status: "Banned", date: "2026-05-29", notes: "Curbed bounce-loop disruption." },
    { card: "Phantom Tidemaw", format: "Classic Constructed", status: "Banned", date: "2026-05-29", notes: "Adjusted Illusionist/Pirate top-end threat density." },
    { card: "Reaping Blade", format: "Classic Constructed", status: "Banned", date: "2026-05-29", notes: "3 power for 1 resource without conditionality was deemed above Runeblade weapon standards." },
    { card: "Skyward Serenade", format: "Classic Constructed", status: "Banned", date: "2026-05-29", notes: "Curbed Aura/Illusionist tutoring consistency." },
    { card: "Volzar, the Lightning Rod", format: "Classic Constructed", status: "Banned", date: "2026-05-29", notes: "Reined in Oscilio's arcane burst potential." },
    { card: "Beckoning Haunt", format: "Silver Age", status: "Banned", date: "2026-05-29", notes: "Silver Age seasonal ban wave." },
    { card: "Deathly Delight", format: "Silver Age", status: "Banned", date: "2026-05-29", notes: "Silver Age seasonal ban wave." },
    { card: "Ebon Fold", format: "Silver Age", status: "Banned", date: "2026-05-29", notes: "Silver Age seasonal ban wave." },
    { card: "Flourish", format: "Silver Age", status: "Banned", date: "2026-05-29", notes: "Silver Age seasonal ban wave." },
    { card: "Reaping Blade", format: "Silver Age", status: "Banned", date: "2026-05-29", notes: "Silver Age seasonal ban wave." },
    { card: "Vantom Wraith", format: "Silver Age", status: "Banned", date: "2026-05-29", notes: "Silver Age seasonal ban wave." },
    { card: "Volzar, the Lightning Rod", format: "Silver Age", status: "Banned", date: "2026-05-29", notes: "Silver Age seasonal ban wave." },
    { card: "Aether Spindle", format: "Silver Age", status: "Unbanned", date: "2026-05-29", notes: "Silver Age seasonal unban." },
    { card: "Burn Up // Shock", format: "Silver Age", status: "Unbanned", date: "2026-05-29", notes: "Silver Age seasonal unban." },
    { card: "Lightning Press", format: "Silver Age", status: "Unbanned", date: "2026-05-29", notes: "Silver Age seasonal unban." },
    { card: "Remembrance", format: "Classic Constructed", status: "Banned", date: "2026-07-06", notes: "Pre-Pro Tour: Las Vegas ban preventing infinite recursion of power cards." },
    { card: "Electromagnetic Somersault (Blue)", format: "Classic Constructed", status: "Unbanned", date: "2026-07-06", notes: "Blue copy returned to Classic Constructed legality." },
    { card: "Skyward Serenade", format: "Classic Constructed", status: "Unbanned", date: "2026-07-06", notes: "Returned to Classic Constructed ahead of Pro Tour: Las Vegas." },
    { card: "Talk a Big Game (All Colors)", format: "Classic Constructed", status: "Unbanned", date: "2026-07-06", notes: "Unbanned following metagame shifts." },
    { card: "Cash In", format: "Silver Age", status: "Unbanned", date: "2026-07-06", notes: "Silver Age mid-season unban." },
    { card: "Seeds of Agony (All Colors)", format: "Silver Age", status: "Unbanned", date: "2026-07-06", notes: "Silver Age mid-season unban." },
    { card: "Steelblade Shunt", format: "Silver Age", status: "Unbanned", date: "2026-07-06", notes: "Silver Age mid-season unban." },
    { card: "Vigorous Smashup", format: "Silver Age", status: "Unbanned", date: "2026-07-06", notes: "Silver Age mid-season unban." },
    { card: "Entwine Lightning", format: "Classic Constructed", status: "Banned", date: "2026-09-18", notes: "Banned in Classic Constructed to temper Lightning aggro chains." },
    { card: "Brand with Cinderclaw (All Colors)", format: "Classic Constructed", status: "Unbanned", date: "2026-09-18", notes: "Returned to give Draconic Ninjas extra firepower against control." },
    { card: "Absorb in Aether", format: "Silver Age", status: "Banned", date: "2026-09-18", notes: "Silver Age seasonal rotation ban." },
    { card: "Beaten Trackers", format: "Silver Age", status: "Banned", date: "2026-09-18", notes: "Silver Age seasonal rotation ban." },
    { card: "Emeritus Scolding", format: "Silver Age", status: "Banned", date: "2026-09-18", notes: "Silver Age seasonal rotation ban." },
    { card: "Harmonized Kodachi", format: "Silver Age", status: "Banned", date: "2026-09-18", notes: "Silver Age seasonal rotation ban." },
    { card: "Lightning Press", format: "Silver Age", status: "Banned", date: "2026-09-18", notes: "Silver Age seasonal rotation ban." },
    { card: "Pulping", format: "Silver Age", status: "Banned", date: "2026-09-18", notes: "Silver Age seasonal rotation ban." },
    { card: "Sigil of Suffering", format: "Silver Age", status: "Banned", date: "2026-09-18", notes: "Silver Age seasonal rotation ban." },
    { card: "Snapback (All Colors)", format: "Silver Age", status: "Banned", date: "2026-09-18", notes: "Silver Age seasonal rotation ban." },
    { card: "Flourish", format: "Silver Age", status: "Unbanned", date: "2026-09-18", notes: "Silver Age seasonal unban." },
    { card: "Sirens of Safe Harbor", format: "Silver Age", status: "Unbanned", date: "2026-09-18", notes: "Silver Age seasonal unban." },
    { card: "Vantom Wraith", format: "Silver Age", status: "Unbanned", date: "2026-09-18", notes: "Silver Age seasonal unban." },
    { card: "Traverse the Universe", format: "Classic Constructed", status: "Banned", date: "2026-10-26", notes: "Expanded beyond its intended design scope as Mystic targets grew." },
    { card: "Entwine Lightning", format: "Classic Constructed", status: "Unbanned", date: "2026-10-26", notes: "Unbanned in Classic Constructed." },
    { card: "Orb-Weaver Spinneret (Blue, Yellow)", format: "Classic Constructed", status: "Unbanned", date: "2026-10-26", notes: "Returned to full playability in Classic Constructed." },
    { card: "Absorb in Aether", format: "Silver Age", status: "Unbanned", date: "2026-10-26", notes: "Unbanned in Silver Age." },
    { card: "Decimator Great Axe", format: "Classic Constructed", status: "Banned", date: "2026-12-07", notes: "Warriors overperformed; pushes Dorinthea back toward offensive builds." },
    { card: "Ripple Away", format: "Classic Constructed", status: "Banned", date: "2026-12-07", notes: "Removed generic defensive card capable of blanking an opponent's entire turn." },
    { card: "Bonds of Ancestry (Yellow, Blue)", format: "Classic Constructed", status: "Unbanned", date: "2026-12-07", notes: "Unbanned to restore Katsu ahead of 2027 Road to Nationals." },
    { card: "Chart the High Seas", format: "Classic Constructed", status: "Unbanned", date: "2026-12-07", notes: "Unbanned to bring Gravy Bones back into competitive contention." },
    { card: "Plume of Evergrowth", format: "Classic Constructed", status: "Unbanned", date: "2026-12-07", notes: "Unbanned in Classic Constructed." },
    { card: "Plunder Run (All Colors)", format: "Classic Constructed", status: "Unbanned", date: "2026-12-07", notes: "Unbanned after nearly 5 years to boost aggressive strategies." },
    { card: "Reaping Blade", format: "Classic Constructed", status: "Unbanned", date: "2026-12-07", notes: "Returned to Runeblade legality." },
    { card: "Wrath of Retribution", format: "Classic Constructed", status: "Unbanned", date: "2026-12-07", notes: "Returned to Cindra's card pool." },
    { card: "Bittering Thorns (All Colors)", format: "Silver Age", status: "Banned", date: "2026-12-07", notes: "Banned in Silver Age ahead of Calling: Portland." },
    { card: "Decimator Great Axe", format: "Silver Age", status: "Banned", date: "2026-12-07", notes: "Banned in Silver Age ahead of Calling: Portland." },
    { card: "Flying Kick (All Colors)", format: "Silver Age", status: "Banned", date: "2026-12-07", notes: "Banned in Silver Age ahead of Calling: Portland." },
    { card: "Mask of Many Faces", format: "Silver Age", status: "Banned", date: "2026-12-07", notes: "Banned in Silver Age ahead of Calling: Portland." },
    { card: "Run Through (Yellow, Blue)", format: "Silver Age", status: "Banned", date: "2026-12-07", notes: "Banned in Silver Age ahead of Calling: Portland." },
    { card: "Sirens of Safe Harbor (Yellow, Blue)", format: "Silver Age", status: "Banned", date: "2026-12-07", notes: "Banned in Silver Age ahead of Calling: Portland." },
    { card: "Bonds of Ancestry (Blue)", format: "Silver Age", status: "Unbanned", date: "2026-12-07", notes: "Unbanned in Silver Age to diversify the metagame." },
    { card: "Electromagnetic Somersault (Blue)", format: "Silver Age", status: "Unbanned", date: "2026-12-07", notes: "Unbanned in Silver Age to diversify the metagame." },
    { card: "Emeritus Scolding (Yellow)", format: "Silver Age", status: "Unbanned", date: "2026-12-07", notes: "Unbanned in Silver Age to diversify the metagame." },
    { card: "Honing Hood", format: "Silver Age", status: "Unbanned", date: "2026-12-07", notes: "Unbanned in Silver Age to diversify the metagame." },
    { card: "Nimby (Blue)", format: "Silver Age", status: "Unbanned", date: "2026-12-07", notes: "Unbanned in Silver Age to diversify the metagame." },
    { card: "Plunder Run (Yellow)", format: "Silver Age", status: "Unbanned", date: "2026-12-07", notes: "Unbanned in Silver Age to diversify the metagame." },
    { card: "Pulping (All Colors)", format: "Silver Age", status: "Unbanned", date: "2026-12-07", notes: "Unbanned in Silver Age to diversify the metagame." }
];

// ============================================================================
// 2. LIVING LEGEND DATA STORE (POPULATED FROM ./data/living-legend-heroes.json)
// ============================================================================
const HERO_DATA_URL = "./data/living-legend-heroes.json";

const fallbackHeroData = {
    lastUpdated: "2026-12-16",
    ascendedHeroes: [
        // --- CLASSIC CONSTRUCTED LIVING LEGENDS (27 ASCENDED) ---
        { hero: "Bravo, Star of the Show", format: "Classic Constructed", heroClass: "Elemental Guardian", weapon: "None (Paired with Anothos / Titan's Fist)", points: 1582, debutDate: "2022-02-04", debutSet: "Everfest", ascensionDate: "2022-06-24", notes: "First hero in Flesh and Blood history to attain Living Legend status, dominating Pro Tour: New Jersey and Spring 2022 events." },
        { hero: "Chane, Bound by Shadow", format: "Classic Constructed", heroClass: "Shadow Runeblade", weapon: "Galaxxi Black", points: 1102, debutDate: "2021-05-07", debutSet: "Monarch", ascensionDate: "2022-06-24", notes: "Ascended alongside Bravo, Star of the Show after Pro Quest Season 2, unlocking Seeds of Agony in CC." },
        { hero: "Prism, Sculptor of Arc Light", format: "Classic Constructed", heroClass: "Light Illusionist", weapon: "Luminaris", points: 1098, debutDate: "2021-05-07", debutSet: "Monarch", ascensionDate: "2022-08-30", notes: "Third hero to ascend in Classic Constructed, retiring the original Luminaris." },
        { hero: "Oldhim, Grandfather of Eternity", format: "Classic Constructed", heroClass: "Elemental Guardian", weapon: "Winter's Wail", points: 1186, debutDate: "2021-09-24", debutSet: "Tales of Aria", ascensionDate: "2023-07-07", notes: "Ascended after defining defensive fatigue and disruption across 2022–2023." },
        { hero: "Briar, Warden of Thorns", format: "Classic Constructed", heroClass: "Elemental Runeblade", weapon: "Rosetta Thorn", points: 1158, debutDate: "2021-09-24", debutSet: "Tales of Aria", ascensionDate: "2023-09-19", notes: "Crossed 1,000 points following 2023 Nationals season, retiring Rosetta Thorn from Classic Constructed." },
        { hero: "Lexi, Livewire", format: "Classic Constructed", heroClass: "Elemental Ranger", weapon: "Voltaire, Strike Twice", points: 1036, debutDate: "2021-09-24", debutSet: "Tales of Aria", ascensionDate: "2023-11-06", notes: "Completed the Tales of Aria trio's ascension following Outsiders and World Championship: Barcelona." },
        { hero: "Iyslander, Stormbind", format: "Classic Constructed", heroClass: "Elemental Wizard", weapon: "Kraken's Aethervein", points: 1012, debutDate: "2022-06-24", debutSet: "Uprising", ascensionDate: "2023-12-01", notes: "Ascended after dominant instant-speed Ice disruption runs across 2023." },
        { hero: "Dromai, Ash Artist", format: "Classic Constructed", heroClass: "Draconic Illusionist", weapon: "Storm of Sandikai", points: 1096, debutDate: "2022-06-24", debutSet: "Uprising", ascensionDate: "2024-04-19", notes: "Retired her dragon army and Storm of Sandikai following Pro Tour: Los Angeles and Pro Quest season." },
        { hero: "Viserai, Rune Blood", format: "Classic Constructed", heroClass: "Runeblade", weapon: "Nebula Blade", points: 1051, debutDate: "2020-03-27", debutSet: "Arcane Rising", ascensionDate: "2025-02-28", notes: "Flesh and Blood's original Runeblade ascended nearly five years after his debut in Arcane Rising." },
        { hero: "Zen, Tamer of Purpose", format: "Classic Constructed", heroClass: "Mystic Ninja", weapon: "Tiger Taming Khakkara", points: 1000, debutDate: "2024-05-31", debutSet: "Part the Mistveil", ascensionDate: "2025-04-25", notes: "Hit exactly 1,000 points during Pro Quest: Singapore after defining the 2024–2025 Mystic era." },
        { hero: "Enigma, Ledger of Ancestry", format: "Classic Constructed", heroClass: "Mystic Illusionist", weapon: "Cosmo, Scroll of Ancestral Tapestry", points: 1046, debutDate: "2024-05-31", debutSet: "Part the Mistveil", ascensionDate: "2025-04-25", notes: "Ascended on the same day as Zen during Pro Quest: Singapore." },
        { hero: "Aurora, Shooting Star", format: "Classic Constructed", heroClass: "Elemental Runeblade", weapon: "Star Fall", points: 1051, debutDate: "2024-09-20", debutSet: "Rosetta", ascensionDate: "2025-05-09", notes: "Surged to Living Legend in under eight months following Rosetta's release." },
        { hero: "Nuu, Alluring Desire", format: "Classic Constructed", heroClass: "Mystic Assassin", weapon: "Beckoning Mistblade", points: 1004, debutDate: "2024-05-31", debutSet: "Part the Mistveil", ascensionDate: "2025-06-20", notes: "Completed the Part the Mistveil trio's ascension into Living Legend." },
        { hero: "Dash, Inventor Extraordinaire", format: "Classic Constructed", heroClass: "Mechanologist", weapon: "Teklo Plasma Pistol", points: 1014, debutDate: "2020-03-27", debutSet: "Arcane Rising", ascensionDate: "2025-07-11", notes: "Original Arcane Rising Mechanologist crossed 1,000 points over five years after debut." },
        { hero: "Azalea, Ace in the Hole", format: "Classic Constructed", heroClass: "Ranger", weapon: "Death Dealer", points: 1036, debutDate: "2020-03-27", debutSet: "Arcane Rising", ascensionDate: "2025-07-18", notes: "Original Arcane Rising Ranger ascended following Pro Tour: Singapore." },
        { hero: "Kano, Dracai of Aether", format: "Classic Constructed", heroClass: "Wizard", weapon: "Crucible of Aetherweave", points: 1028, debutDate: "2020-03-27", debutSet: "Arcane Rising", ascensionDate: "2025-12-19", notes: "Completed the ascension of all four original Arcane Rising heroes after Battle Hardened: Vienna." },
        { hero: "Florian, Rotwood Harbinger", format: "Classic Constructed", heroClass: "Elemental Runeblade", weapon: "Rotwood Reaper", points: 1029, debutDate: "2024-09-20", debutSet: "Rosetta", ascensionDate: "2026-01-23", notes: "Earth Runeblade from Rosetta ascended in January 2026." },
        { hero: "Kayo, Armed and Dangerous", format: "Classic Constructed", heroClass: "Brute", weapon: "Mandible Claw", points: 1014, debutDate: "2024-02-02", debutSet: "Heavy Hitters", ascensionDate: "2026-03-13", notes: "Heavy Hitters Brute champion crossed 1,000 points in March 2026." },
        { hero: "Verdance, Thorn of the Rose", format: "Classic Constructed", heroClass: "Elemental Wizard", weapon: "Staff of Verdant Shoots", points: 1019, debutDate: "2024-09-20", debutSet: "Rosetta", ascensionDate: "2026-03-20", notes: "Earth Wizard from Rosetta ascended one week after Kayo." },
        { hero: "Prism, Awakener of Sol", format: "Classic Constructed", heroClass: "Light Illusionist", weapon: "Luminaris, Angel's Glow / Celestial Fury", points: 1010, debutDate: "2023-07-14", debutSet: "Dusk till Dawn", ascensionDate: "2026-07-03", notes: "Second incarnation of Prism ascended during 2026 National Championships." },
        { hero: "Victor Goldmane, High and Mighty", format: "Classic Constructed", heroClass: "Guardian", weapon: "Miller's Grindstone", points: 1033, debutDate: "2024-02-02", debutSet: "Heavy Hitters", ascensionDate: "2026-07-10", notes: "Heavy Hitters Clash Guardian ascended in July 2026." },
        { hero: "Dash I/O", format: "Classic Constructed", heroClass: "Mechanologist", weapon: "Symbiosis Shot", points: 1018, debutDate: "2023-10-06", debutSet: "Bright Lights", ascensionDate: "2026-10-16", notes: "Ascended following Week 3 of Pro Quest: London." },
        { hero: "Kassai of the Golden Sand", format: "Classic Constructed", heroClass: "Warrior", weapon: "Cintari Saber", points: 1048, debutDate: "2024-02-02", debutSet: "Heavy Hitters", ascensionDate: "2026-10-16", notes: "Ascended alongside Dash I/O and Oscilio after Week 3 of Pro Quest: London." },
        { hero: "Oscilio, Constella Intelligence", format: "Classic Constructed", heroClass: "Elemental Wizard", weapon: "Volzar, the Lightning Rod", points: 1013, debutDate: "2024-09-20", debutSet: "Rosetta", ascensionDate: "2026-10-16", notes: "Completed the ascension of all four Rosetta heroes during Pro Quest: London Week 3." },
        { hero: "Arakni, Marionette", format: "Classic Constructed", heroClass: "Assassin", weapon: "Hunter's Klaive", points: 1015, debutDate: "2025-01-31", debutSet: "The Hunted", ascensionDate: "2026-10-23", notes: "Ascended alongside Fai after Week 4 of Pro Quest: London." },
        { hero: "Fai, Rising Rebellion", format: "Classic Constructed", heroClass: "Draconic Ninja", weapon: "Searing Emberblade", points: 1022, debutDate: "2022-06-24", debutSet: "Uprising", ascensionDate: "2026-10-23", notes: "Completed the Uprising trio's ascension after more than four years in Classic Constructed." },
        { hero: "Cindra, Dracai of Retribution", format: "Classic Constructed", heroClass: "Draconic Ninja", weapon: "Kunai of Retribution", points: 1085, debutDate: "2025-01-31", debutSet: "The Hunted", ascensionDate: "2026-10-30", notes: "Ascended following Week 5 of Pro Quest: London and Calling: Mexico City." },

        // --- BLITZ LIVING LEGENDS (ARCHIVED JAN 1, 2026) ---
        { hero: "Viserai", format: "Blitz", heroClass: "Runeblade", weapon: "Nebula Blade", points: 1018, debutDate: "2020-03-27", debutSet: "Arcane Rising", ascensionDate: "2022-05-02", notes: "First young hero to reach Living Legend status in Blitz Constructed." },
        { hero: "Oldhim", format: "Blitz", heroClass: "Elemental Guardian", weapon: "Winter's Wail", points: 1044, debutDate: "2021-09-24", debutSet: "Tales of Aria", ascensionDate: "2023-05-04", notes: "Ascended in Blitz alongside young Iyslander in May 2023." },
        { hero: "Iyslander", format: "Blitz", heroClass: "Elemental Wizard", weapon: "Kraken's Aethervein", points: 1128, debutDate: "2022-02-04", debutSet: "Everfest", ascensionDate: "2023-05-04", notes: "Ascended alongside young Oldhim, unbanning Hypothermia and Aether Icevein in Blitz." },
        { hero: "Chane", format: "Blitz", heroClass: "Shadow Runeblade", weapon: "Galaxxi Black", points: 1008, debutDate: "2021-05-07", debutSet: "Monarch", ascensionDate: "2023-11-24", notes: "Ascended during Skirmish Season 8 in November 2023." },
        { hero: "Kano", format: "Blitz", heroClass: "Wizard", weapon: "Crucible of Aetherweave", points: 1070, debutDate: "2020-03-27", debutSet: "Arcane Rising", ascensionDate: "2023-12-01", notes: "Ascended on the same day as Kassai, Cintari Sellsword." },
        { hero: "Kassai, Cintari Sellsword", format: "Blitz", heroClass: "Warrior", weapon: "Cintari Saber", points: 1170, debutDate: "2021-10-29", debutSet: "Crucible of War", ascensionDate: "2023-12-01", notes: "Ascended during Skirmish Season 8 at 1,170 points." },
        { hero: "Ira, Crimson Haze", format: "Blitz", heroClass: "Ninja", weapon: "Edge of Autumn", points: 1178, debutDate: "2019-08-31", debutSet: "Ira Welcome Deck", ascensionDate: "2023-12-08", notes: "Flesh and Blood's original Welcome Deck hero ascended during Skirmish Season 8." },
        { hero: "Briar", format: "Blitz", heroClass: "Elemental Runeblade", weapon: "Rosetta Thorn", points: 1046, debutDate: "2021-09-24", debutSet: "Tales of Aria", ascensionDate: "2024-09-06", notes: "Ascended in Blitz in September 2024." },
        { hero: "Dash", format: "Blitz", heroClass: "Mechanologist", weapon: "Teklo Plasma Pistol", points: 1048, debutDate: "2020-03-27", debutSet: "Arcane Rising", ascensionDate: "2024-09-06", notes: "Ascended alongside young Briar in September 2024." },
        { hero: "Rhinar", format: "Blitz", heroClass: "Brute", weapon: "Romping Club", points: 1126, debutDate: "2019-10-11", debutSet: "Welcome to Rathe", ascensionDate: "2024-09-13", notes: "First Welcome to Rathe young hero to attain Living Legend in Blitz." },
        { hero: "Victor Goldmane", format: "Blitz", heroClass: "Guardian", weapon: "Miller's Grindstone", points: 1005, debutDate: "2024-02-02", debutSet: "Heavy Hitters", ascensionDate: "2024-12-13", notes: "Ascended in Blitz in December 2024." },
        { hero: "Blaze, Firemind", format: "Blitz", heroClass: "Wizard", weapon: "Crucible of Aetherweave", points: 1016, debutDate: "2024-04-01", debutSet: "Convention Promo", ascensionDate: "2025-11-21", notes: "Final hero to cross 1,000 points in Blitz before LSS retired the Blitz LL leaderboard on Jan 1, 2026." }
    ],
    activeClassicConstructed: [
        { id: "dorinthea", hero: "Dorinthea Ironsong", heroClass: "Warrior", weapon: "Dawnblade", points: 833, multiplier: "1.5x", debutSet: "Welcome to Rathe (Oct 2019)", recentHighlight: "2nd Calling: Sydney 2026, 3rd Calling: Shenzhen 2026" },
        { id: "katsu", hero: "Katsu, the Wanderer", heroClass: "Ninja", weapon: "Harmonized Kodachi", points: 803, multiplier: "1.5x", debutSet: "Welcome to Rathe (Oct 2019)", recentHighlight: "1st National Championship 2026 - Australia" },
        { id: "bravo", hero: "Bravo, Showstopper", heroClass: "Guardian", weapon: "Anothos", points: 775, multiplier: "1.5x", debutSet: "Welcome to Rathe (Oct 2019)", recentHighlight: "Original Welcome to Rathe Guardian contender" },
        { id: "boltyn", hero: "Ser Boltyn, Breaker of Dawn", heroClass: "Light Warrior", weapon: "Raydn, Duskbane", points: 658, multiplier: "1.5x", debutSet: "Monarch (May 2021)", recentHighlight: "Top 8 Calling: Shenzhen & Sydney 2026" },
        { id: "gravy", hero: "Gravy Bones, Shipwrecked Looter", heroClass: "Pirate Necromancer", weapon: "Compass of Sunken Depths", points: 649, multiplier: "1.0x", debutSet: "High Seas (Jun 2025)", recentHighlight: "Top 8 World Championship & Calling: Paris 2026" },
        { id: "jarl", hero: "Jarl Vetreiði", heroClass: "Elemental Guardian", weapon: "Summit, the Unforgiving", points: 452, multiplier: "1.5x", debutSet: "Armory Deck Origins (Nov 2024)", recentHighlight: "2nd Calling: Paris 2026, 3rd Calling: Sydney 2026" },
        { id: "levia", hero: "Levia, Shadowborn Abomination", heroClass: "Shadow Brute", weapon: "Hexagore, the Death Hydra", points: 444, multiplier: "1.5x", debutSet: "Monarch (May 2021)", recentHighlight: "Consistent Shadow Brute contender" },
        { id: "rhinar", hero: "Rhinar, Reckless Rampage", heroClass: "Brute", weapon: "Romping Club", points: 432, multiplier: "1.5x", debutSet: "Welcome to Rathe (Oct 2019)", recentHighlight: "Last remaining original Welcome to Rathe Brute" },
        { id: "uzuri", hero: "Uzuri, Switchblade", heroClass: "Assassin", weapon: "Spider's Bite / Nerve Scalpel", points: 411, multiplier: "1.5x", debutSet: "Outsiders (Mar 2023)", recentHighlight: "Outsiders stealth Assassin specialist" },
        { id: "fang", hero: "Fang, Dracai of Blades", heroClass: "Draconic Warrior", weapon: "Obsidian Fire Vein", points: 378, multiplier: "1.0x", debutSet: "The Hunted (Jan 2025)", recentHighlight: "Draconic fealty Warrior from The Hunted" },
        { id: "vynnset", hero: "Vynnset, Iron Maiden", heroClass: "Shadow Runeblade", weapon: "Flail of Agony", points: 309, multiplier: "1.5x", debutSet: "Dusk till Dawn (Jul 2023)", recentHighlight: "Only remaining active Shadow Runeblade in CC" },
        { id: "arakni_huntsman", hero: "Arakni, Huntsman", heroClass: "Assassin", weapon: "Spider's Bite", points: 266, multiplier: "1.5x", debutSet: "Dynasty (Nov 2022)", recentHighlight: "Original Contract Assassin" },
        { id: "teklovossen", hero: "Teklovossen, Esteemed Magnate", heroClass: "Mechanologist", weapon: "Teklo Leveler", points: 248, multiplier: "1.5x", debutSet: "Bright Lights (Oct 2023)", recentHighlight: "Evo singularity Mechanologist" },
        { id: "ira", hero: "Ira, Scarlet Revenger", heroClass: "Ninja", weapon: "Edge of Autumn", points: 232, multiplier: "1.5x", debutSet: "5th Anniversary Promo (Nov 2024)", recentHighlight: "Adult incarnation of Ira" },
        { id: "arakni_slipped", hero: "Arakni, 5L!p3d 7hRu 7h3 cR4X", heroClass: "Chaos Assassin", weapon: "Hunter's Klaive", points: 206, multiplier: "1.0x", debutSet: "The Hunted (Jan 2025)", recentHighlight: "Chaos Assassin identity-shifting hero" },
        { id: "riptide", hero: "Riptide, Lurker of the Deep", heroClass: "Ranger", weapon: "Barbed Castaway", points: 141, multiplier: "1.5x", debutSet: "Outsiders (Mar 2023)", recentHighlight: "Trap-focused Ranger from Outsiders" },
        { id: "maxx", hero: "Maxx 'The Hype' Nitro", heroClass: "Mechanologist", weapon: "Banksy", points: 84, multiplier: "1.5x", debutSet: "Bright Lights (Oct 2023)", recentHighlight: "Hyper Driver Mechanologist" },
        { id: "betsy", hero: "Betsy, Skin in the Game", heroClass: "Guardian", weapon: "Pile Driver", points: 54, multiplier: "1.5x", debutSet: "Heavy Hitters (Feb 2024)", recentHighlight: "Wager-focused Guardian from Heavy Hitters" },
        { id: "puffin", hero: "Puffin, Hightail", heroClass: "Pirate Mechanologist", weapon: "Spitfire", points: 51, multiplier: "1.0x", debutSet: "High Seas (Jun 2025)", recentHighlight: "Cog and sky-pirate Mechanologist" },
        { id: "pleiades", hero: "Pleiades, Superstar", heroClass: "Revered Guardian", weapon: "Moment Maker", points: 49, multiplier: "1.0x", debutSet: "Super Slam (Sep 2025)", recentHighlight: "Suspense-aura Guardian from Super Slam" },
        { id: "marlynn", hero: "Marlynn, Treasure Hunter", heroClass: "Pirate Ranger", weapon: "Hammerhead, Harpoon Cannon", points: 46, multiplier: "1.0x", debutSet: "High Seas (Jun 2025)", recentHighlight: "Harpoon and Gold Ranger from High Seas" },
        { id: "valda", hero: "Valda, Seismic Impact", heroClass: "Guardian", weapon: "High Riser", points: 42, multiplier: "1.0x", debutSet: "Mastery Pack Guardian (Aug 2025)", recentHighlight: "Seismic Surge Guardian" },
        { id: "oscilio_forked", hero: "Oscilio, Forked Continuum", heroClass: "Elemental Wizard", weapon: "Volzar, Meteor Storm", points: 35, multiplier: "0.75x", debutSet: "2026 Release", recentHighlight: "Alternate Lightning Wizard incarnation" },
        { id: "kayo_cheat", hero: "Kayo, Underhanded Cheat", heroClass: "Reviled Brute", weapon: "Savage Claw", points: 33, multiplier: "1.0x", debutSet: "Super Slam (Sep 2025)", recentHighlight: "Reviled Brute from Super Slam" },
        { id: "zyggy", hero: "Zyggy Starlight", heroClass: "Elemental Illusionist", weapon: "Aphrodias", points: 29, multiplier: "0.75x", debutSet: "2026 Release", recentHighlight: "Lightning Illusionist" },
        { id: "olympia", hero: "Olympia, Prized Fighter", heroClass: "Warrior", weapon: "Golden Grail", points: 24, multiplier: "1.5x", debutSet: "Heavy Hitters (Feb 2024)", recentHighlight: "Gold-wager Warrior from Heavy Hitters" },
        { id: "aurora_legacy", hero: "Aurora, Legacy of Tempest", heroClass: "Elemental Runeblade", weapon: "Scorpio, Comet Tail", points: 18, multiplier: "0.75x", debutSet: "2026 Release", recentHighlight: "Alternate Lightning Runeblade incarnation" },
        { id: "mortimer", hero: "Dr. Mortimer, Blight of the Pits", heroClass: "Alchemist / Necromancer", weapon: "Humour Plunge", points: 14, multiplier: "0.75x", debutSet: "2026 Release", recentHighlight: "2026 newcomer" },
        { id: "hala", hero: "Hala, Bladesaint of the Vow", heroClass: "Warrior", weapon: "Zenith Blade", points: 12, multiplier: "0.75x", debutSet: "2026 Release", recentHighlight: "2026 Warrior release" },
        { id: "viserai_forsaken", hero: "Viserai, the Forsaken", heroClass: "Runeblade", weapon: "Seven Sin Nebula", points: 10, multiplier: "0.75x", debutSet: "2026 Release", recentHighlight: "Alternate Runeblade incarnation" },
        { id: "tuffnut", hero: "Tuffnut, Bumbling Hulkster", heroClass: "Revered Brute", weapon: "Rok", points: 8, multiplier: "1.0x", debutSet: "Super Slam (Sep 2025)", recentHighlight: "Revered Brute from Super Slam" },
        { id: "lyath", hero: "Lyath Goldmane, Vile Savant", heroClass: "Reviled Guardian", weapon: "Lionclaw Maul", points: 6, multiplier: "1.0x", debutSet: "Super Slam (Sep 2025)", recentHighlight: "Reviled Guardian from Super Slam" },
        { id: "malice", hero: "Malice, Domina of the Dead", heroClass: "Shadow Necromancer", weapon: "Vox Necropolis", points: 4, multiplier: "0.75x", debutSet: "2026 Release", recentHighlight: "Shadow Necromancer" }
    ]
};

let livingLegendHeroes = [];
let activeClassicConstructedHeroes = [];
let heroDataLastUpdated = "";
let heroDataSourceStatus = "Loading...";

// Stores interactive simulator state per hero ID
const simState = {};

// ============================================================================
// 3. TAB SWITCHING LOGIC
// ============================================================================
const tabBtns = document.querySelectorAll('.tab-btn');
const bnrView = document.getElementById('bnrView');
const llView = document.getElementById('llView');
const activeView = document.getElementById('activeView');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        bnrView.classList.add('hidden');
        llView.classList.add('hidden');
        activeView.classList.add('hidden');

        const targetTab = btn.dataset.tab;
        if (targetTab === 'bnr') bnrView.classList.remove('hidden');
        if (targetTab === 'll') llView.classList.remove('hidden');
        if (targetTab === 'active') activeView.classList.remove('hidden');
    });
});

// ============================================================================
// 4. BANNED & RESTRICTED CARDS LOGIC
// ============================================================================
const feed = document.getElementById('announcementsFeed');
const statsBar = document.getElementById('statsBar');
const searchInput = document.getElementById('searchInput');
const formatFilter = document.getElementById('formatFilter');
const statusFilter = document.getElementById('statusFilter');
const dateMode = document.getElementById('dateMode');
const targetDate = document.getElementById('targetDate');
const startDate = document.getElementById('startDate');
const endDate = document.getElementById('endDate');
const singleDateWrapper = document.getElementById('singleDateWrapper');
const rangeDateWrapper = document.getElementById('rangeDateWrapper');
const announcementPreset = document.getElementById('announcementPreset');
const resetFiltersBtn = document.getElementById('resetFiltersBtn');

function getBaseCardName(cardName) {
    return cardName.replace(/\s*\([^)]*\)\s*/g, '').trim();
}

function formatDuration(totalDays) {
    if (totalDays <= 0) return "0 days";
    const years = Math.floor(totalDays / 365);
    const months = Math.floor((totalDays % 365) / 30);
    const days = (totalDays % 365) % 30;

    const parts = [];
    if (years > 0) parts.push(`${years} yr${years > 1 ? 's' : ''}`);
    if (months > 0) parts.push(`${months} mo${months > 1 ? 's' : ''}`);
    if (days > 0 && years === 0) parts.push(`${days} day${days > 1 ? 's' : ''}`);

    return `${totalDays.toLocaleString()} days (${parts.join(', ')})`;
}

function getCardHistoryStats(cardName, format) {
    const baseName = getBaseCardName(cardName);
    const history = historicalAnnouncements
        .filter(item => getBaseCardName(item.card) === baseName && item.format === format)
        .sort((a, b) => new Date(a.date) - new Date(b.date));

    const firstRestrictedEvent = history.find(h => ["Banned", "Suspended", "Restricted"].includes(h.status));
    const firstBanDate = firstRestrictedEvent ? firstRestrictedEvent.date : history[0].date;
    const mostRecentEvent = history[history.length - 1];

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let totalDaysRestricted = 0;
    let lockStartDate = null;

    history.forEach(event => {
        const eventDate = new Date(event.date + "T00:00:00");
        const isLockingAction = ["Banned", "Suspended", "Restricted"].includes(event.status);
        const isUnlockingAction = ["Unbanned", "Unrestricted"].includes(event.status);

        if (isLockingAction && !lockStartDate) {
            lockStartDate = eventDate;
        } else if (isUnlockingAction && lockStartDate) {
            const diffDays = Math.max(0, Math.round((eventDate - lockStartDate) / (1000 * 60 * 60 * 24)));
            totalDaysRestricted += diffDays;
            lockStartDate = null;
        }
    });

    if (lockStartDate) {
        const diffDays = Math.max(0, Math.round((today - lockStartDate) / (1000 * 60 * 60 * 24)));
        totalDaysRestricted += diffDays;
    }

    return {
        firstBanDate,
        mostRecentEvent,
        totalDurationText: formatDuration(totalDaysRestricted),
        timeline: history
    };
}

function populateDatePresets() {
    const uniqueDates = [...new Set(historicalAnnouncements.map(a => a.date))].sort((a, b) => new Date(b) - new Date(a));
    uniqueDates.forEach(date => {
        const option = document.createElement('option');
        option.value = date;
        option.textContent = date;
        announcementPreset.appendChild(option);
    });
}

dateMode.addEventListener('change', () => {
    const mode = dateMode.value;
    singleDateWrapper.style.display = (mode === 'EXACT' || mode === 'ON_OR_BEFORE') ? 'flex' : 'none';
    rangeDateWrapper.style.display = (mode === 'RANGE') ? 'flex' : 'none';
    renderFeed();
});

announcementPreset.addEventListener('change', () => {
    if (announcementPreset.value) {
        dateMode.value = 'EXACT';
        singleDateWrapper.style.display = 'flex';
        rangeDateWrapper.style.display = 'none';
        targetDate.value = announcementPreset.value;
    } else {
        dateMode.value = 'ALL';
        singleDateWrapper.style.display = 'none';
        targetDate.value = '';
    }
    renderFeed();
});

resetFiltersBtn.addEventListener('click', () => {
    searchInput.value = '';
    formatFilter.value = 'ALL';
    statusFilter.value = 'ALL';
    dateMode.value = 'ALL';
    targetDate.value = '';
    startDate.value = '';
    endDate.value = '';
    announcementPreset.value = '';
    singleDateWrapper.style.display = 'none';
    rangeDateWrapper.style.display = 'none';
    renderFeed();
});

function renderFeed() {
    const query = searchInput.value.toLowerCase();
    const format = formatFilter.value;
    const status = statusFilter.value;
    const mode = dateMode.value;
    const tDate = targetDate.value;
    const sDate = startDate.value;
    const eDate = endDate.value;

    const filtered = historicalAnnouncements.filter(item => {
        const matchesSearch = item.card.toLowerCase().includes(query) || item.notes.toLowerCase().includes(query);
        const matchesFormat = format === 'ALL' || item.format === format;
        const matchesStatus = status === 'ALL' || item.status === status;

        let matchesDate = true;
        if (mode === 'EXACT' && tDate) {
            matchesDate = item.date === tDate;
        } else if (mode === 'ON_OR_BEFORE' && tDate) {
            matchesDate = item.date <= tDate;
        } else if (mode === 'RANGE') {
            if (sDate && item.date < sDate) matchesDate = false;
            if (eDate && item.date > eDate) matchesDate = false;
        }

        return matchesSearch && matchesFormat && matchesStatus && matchesDate;
    });

    filtered.sort((a, b) => new Date(b.date) - new Date(a.date));

    let dateContextText = "";
    if (mode === 'EXACT' && tDate) dateContextText = ` on <strong>${tDate}</strong>`;
    if (mode === 'ON_OR_BEFORE' && tDate) dateContextText = ` on or before <strong>${tDate}</strong>`;
    if (mode === 'RANGE' && (sDate || eDate)) dateContextText = ` between <strong>${sDate || 'Beginning'}</strong> and <strong>${eDate || 'Present'}</strong>`;

    statsBar.innerHTML = `
        <span>Showing <strong>${filtered.length}</strong> recorded changes${dateContextText} (Click any card to view full history)</span>
        <span>Total Archive Entries: <strong>${historicalAnnouncements.length}</strong></span>
    `;

    if (filtered.length === 0) {
        feed.innerHTML = `<p style="color: var(--text-muted); grid-column: 1 / -1;">No banned or restricted changes found for those exact filters. Try switching Date Filter Mode to <strong>"On or Before Date"</strong> to see what was active on that date.</p>`;
        return;
    }

    feed.innerHTML = filtered.map(item => {
        const stats = getCardHistoryStats(item.card, item.format);
        const timelineHtml = stats.timeline.map(ev => `
            <li class="timeline-item">
                <span class="timeline-date">${ev.date}</span> — 
                <span class="timeline-status">${ev.status}</span>
                ${ev.card !== item.card ? `<span style="color: var(--text-muted);">(${ev.card})</span>` : ''}
            </li>
        `).join('');

        return `
            <article class="entry-card" onclick="toggleCardExpand(this)">
                <div>
                    <div class="entry-header">
                        <div class="card-title">${item.card}</div>
                        <span class="badge badge-${item.status}">${item.status}</span>
                    </div>
                    <div class="meta-row">${item.format} &bull; Effective: ${item.date}</div>
                    <p class="notes">${item.notes}</p>
                </div>

                <div class="expand-hint">
                    <span>Click for ${item.format} ban history</span>
                    <span class="chevron">&#9662;</span>
                </div>

                <div class="history-drawer" onclick="event.stopPropagation()">
                    <div class="history-metrics">
                        <div class="metric-row">
                            <span class="metric-label">First Date Banned/Restricted:</span>
                            <span class="metric-value">${stats.firstBanDate}</span>
                        </div>
                        <div class="metric-row">
                            <span class="metric-label">Total Time Banned/Restricted:</span>
                            <span class="metric-value">${stats.totalDurationText}</span>
                        </div>
                        <div class="metric-row">
                            <span class="metric-label">Most Recent Change:</span>
                            <span class="metric-value">${stats.mostRecentEvent.status} (${stats.mostRecentEvent.date})</span>
                        </div>
                    </div>
                    <div class="timeline-heading">Full ${item.format} Timeline</div>
                    <ul class="timeline-list">
                        ${timelineHtml}
                    </ul>
                </div>
            </article>
        `;
    }).join('');
}

// ============================================================================
// 5. LIVING LEGEND HEROES (ASCENDED) LOGIC
// ============================================================================
const llFeed = document.getElementById('llFeed');
const llStatsBar = document.getElementById('llStatsBar');
const llSearchInput = document.getElementById('llSearchInput');
const llFormatFilter = document.getElementById('llFormatFilter');
const llSortOrder = document.getElementById('llSortOrder');
const llAsOfDate = document.getElementById('llAsOfDate');
const llResetBtn = document.getElementById('llResetBtn');

function renderLLFeed() {
    const query = llSearchInput.value.toLowerCase();
    const format = llFormatFilter.value;
    const sortBy = llSortOrder.value;
    const asOf = llAsOfDate.value;

    const filtered = livingLegendHeroes.filter(h => {
        const matchesSearch =
            h.hero.toLowerCase().includes(query) ||
            h.weapon.toLowerCase().includes(query) ||
            h.heroClass.toLowerCase().includes(query) ||
            h.notes.toLowerCase().includes(query);
        const matchesFormat = format === 'ALL' || h.format === format;
        const matchesDate = !asOf || h.ascensionDate <= asOf;
        return matchesSearch && matchesFormat && matchesDate;
    });

    if (sortBy === 'NEWEST') {
        filtered.sort((a, b) => new Date(b.ascensionDate) - new Date(a.ascensionDate));
    } else if (sortBy === 'OLDEST') {
        filtered.sort((a, b) => new Date(a.ascensionDate) - new Date(b.ascensionDate));
    } else if (sortBy === 'POINTS') {
        filtered.sort((a, b) => b.points - a.points);
    }

    const ccCount = livingLegendHeroes.filter(h => h.format === 'Classic Constructed').length;
    const blitzCount = livingLegendHeroes.filter(h => h.format === 'Blitz').length;

    llStatsBar.innerHTML = `
        <span>Showing <strong>${filtered.length}</strong> Living Legend heroes${asOf ? ` ascended on or before <strong>${asOf}</strong>` : ''} (Click any hero for career details)</span>
        <span>CC: <strong>${ccCount}</strong> &bull; Blitz: <strong>${blitzCount}</strong> &bull; Data: <strong>${heroDataLastUpdated || 'N/A'}</strong> (${heroDataSourceStatus})</span>
    `;

    if (filtered.length === 0) {
        llFeed.innerHTML = `<p style="color: var(--text-muted); grid-column: 1 / -1;">No Living Legend heroes match those filters.</p>`;
        return;
    }

    llFeed.innerHTML = filtered.map(h => {
        const debut = new Date(h.debutDate + "T00:00:00");
        const ascended = new Date(h.ascensionDate + "T00:00:00");
        const activeDays = Math.max(1, Math.round((ascended - debut) / (1000 * 60 * 60 * 24)));
        const badgeClass = h.format === 'Classic Constructed' ? 'badge-LL-CC' : 'badge-LL-Blitz';
        const badgeLabel = h.format === 'Classic Constructed' ? `CC &bull; ${h.points} PTS` : `Blitz &bull; ${h.points} PTS`;

        return `
            <article class="entry-card" onclick="toggleCardExpand(this)">
                <div>
                    <div class="entry-header">
                        <div class="card-title">${h.hero}</div>
                        <span class="badge ${badgeClass}">${badgeLabel}</span>
                    </div>
                    <div class="meta-row">${h.heroClass} &bull; Ascended: ${h.ascensionDate}</div>
                    <div class="weapon-tag"><span>Signature Weapon:</span> ${h.weapon}</div>
                    <p class="notes">${h.notes}</p>
                </div>

                <div class="expand-hint">
                    <span>Click for debut &amp; career span</span>
                    <span class="chevron">&#9662;</span>
                </div>

                <div class="history-drawer" onclick="event.stopPropagation()">
                    <div class="history-metrics">
                        <div class="metric-row">
                            <span class="metric-label">Debut Set &amp; Date:</span>
                            <span class="metric-value">${h.debutSet} (${h.debutDate})</span>
                        </div>
                        <div class="metric-row">
                            <span class="metric-label">Official Ascension Date:</span>
                            <span class="metric-value">${h.ascensionDate}</span>
                        </div>
                        <div class="metric-row">
                            <span class="metric-label">Active Competitive Span:</span>
                            <span class="metric-value">${formatDuration(activeDays)}</span>
                        </div>
                        <div class="metric-row">
                            <span class="metric-label">Final LL Points:</span>
                            <span class="metric-value">${h.points.toLocaleString()} pts</span>
                        </div>
                    </div>
                </div>
            </article>
        `;
    }).join('');
}

llResetBtn.addEventListener('click', () => {
    llSearchInput.value = '';
    llFormatFilter.value = 'ALL';
    llSortOrder.value = 'NEWEST';
    llAsOfDate.value = '';
    renderLLFeed();
});

// ============================================================================
// 6. ACTIVE CC LIVING LEGEND LEADERBOARD & SIMULATOR LOGIC
// ============================================================================
const activeFeed = document.getElementById('activeFeed');
const activeStatsBar = document.getElementById('activeStatsBar');
const activeSearchInput = document.getElementById('activeSearchInput');
const activeTierFilter = document.getElementById('activeTierFilter');
const activeMultiplierFilter = document.getElementById('activeMultiplierFilter');
const activeSortOrder = document.getElementById('activeSortOrder');
const activeResetBtn = document.getElementById('activeResetBtn');

function getHeroSimState(heroId) {
    if (!simState[heroId]) {
        simState[heroId] = { pt: 0, calling: 0, pq: 0, pqBase: 5 };
    }
    return simState[heroId];
}

function formatPts(num) {
    return Number.isInteger(num) ? num.toString() : num.toFixed(2).replace(/\.00$/, '');
}

function updateSimulator(heroId, field, deltaOrValue, isAbsolute = false) {
    const hero = activeClassicConstructedHeroes.find(h => h.id === heroId);
    if (!hero) return;

    const state = getHeroSimState(heroId);
    if (isAbsolute) {
        state[field] = Math.max(0, parseFloat(deltaOrValue) || 0);
    } else {
        state[field] = Math.max(0, state[field] + deltaOrValue);
    }

    refreshSimulatorUI(hero);
}

function resetHeroSimulator(heroId) {
    simState[heroId] = { pt: 0, calling: 0, pq: 0, pqBase: 5 };
    const hero = activeClassicConstructedHeroes.find(h => h.id === heroId);
    if (hero) refreshSimulatorUI(hero);
}

function refreshSimulatorUI(hero) {
    const state = getHeroSimState(hero.id);
    const mult = parseFloat(hero.multiplier);
    const remaining = Math.max(0, 1000 - hero.points);

    const ptGain = 100 * mult;
    const callingGain = 50 * mult;
    const pqGain = state.pqBase * mult;

    const soloPqEl = document.getElementById(`solo-pq-${hero.id}`);
    const pqGainEl = document.getElementById(`pq-gain-${hero.id}`);
    if (soloPqEl) soloPqEl.textContent = pqGain > 0 ? Math.ceil(remaining / pqGain) : "∞";
    if (pqGainEl) pqGainEl.textContent = `+${formatPts(pqGain)} pts/win`;

    const ptCountEl = document.getElementById(`sim-pt-${hero.id}`);
    const callingCountEl = document.getElementById(`sim-calling-${hero.id}`);
    const pqCountEl = document.getElementById(`sim-pq-${hero.id}`);
    if (ptCountEl) ptCountEl.textContent = state.pt;
    if (callingCountEl) callingCountEl.textContent = state.calling;
    if (pqCountEl) pqCountEl.textContent = state.pq;

    const addedPts = (state.pt * ptGain) + (state.calling * callingGain) + (state.pq * pqGain);
    const simulatedTotal = hero.points + addedPts;
    const simPct = Math.min(100, Math.round((simulatedTotal / 1000) * 100));
    const ascended = simulatedTotal >= 1000;

    const bannerEl = document.getElementById(`sim-banner-${hero.id}`);
    const totalEl = document.getElementById(`sim-total-${hero.id}`);
    const statusEl = document.getElementById(`sim-status-${hero.id}`);
    const barEl = document.getElementById(`sim-bar-${hero.id}`);

    if (bannerEl) bannerEl.classList.toggle('ascended', ascended);
    if (totalEl) totalEl.textContent = `${formatPts(simulatedTotal)} / 1,000 pts (+${formatPts(addedPts)})`;
    if (statusEl) {
        statusEl.textContent = ascended ? "ASCENDS TO LIVING LEGEND!" : `${formatPts(1000 - simulatedTotal)} pts short`;
        statusEl.style.color = ascended ? "var(--banned-red)" : "var(--gold)";
    }
    if (barEl) {
        barEl.style.width = `${simPct}%`;
        barEl.className = `progress-fill ${ascended ? 'fill-danger' : (simulatedTotal >= 750 ? 'fill-danger' : 'fill-contender')}`;
    }
}

function renderActiveFeed() {
    const query = activeSearchInput.value.toLowerCase();
    const tier = activeTierFilter.value;
    const mult = activeMultiplierFilter.value;
    const sortBy = activeSortOrder.value;

    const expandedIds = new Set(
        [...document.querySelectorAll('#activeFeed .entry-card.expanded')].map(el => el.dataset.heroId)
    );

    const rankedAll = [...activeClassicConstructedHeroes]
        .sort((a, b) => b.points - a.points)
        .map((h, idx) => ({ ...h, rank: idx + 1 }));

    const filtered = rankedAll.filter(h => {
        const matchesSearch =
            h.hero.toLowerCase().includes(query) ||
            h.weapon.toLowerCase().includes(query) ||
            h.heroClass.toLowerCase().includes(query) ||
            h.debutSet.toLowerCase().includes(query);

        let matchesTier = true;
        if (tier === 'DANGER') matchesTier = h.points >= 750;
        if (tier === 'CONTENDER') matchesTier = h.points >= 400 && h.points < 750;
        if (tier === 'CLIMBING') matchesTier = h.points >= 1 && h.points < 400;
        if (tier === 'NEW') matchesTier = h.points === 0;

        const matchesMult = mult === 'ALL' || h.multiplier === mult;

        return matchesSearch && matchesTier && matchesMult;
    });

    if (sortBy === 'POINTS_DESC') {
        filtered.sort((a, b) => b.points - a.points);
    } else if (sortBy === 'POINTS_ASC') {
        filtered.sort((a, b) => a.points - b.points);
    } else if (sortBy === 'NAME') {
        filtered.sort((a, b) => a.hero.localeCompare(b.hero));
    }

    const dangerCount = rankedAll.filter(h => h.points >= 750).length;

    activeStatsBar.innerHTML = `
        <span>Showing <strong>${filtered.length}</strong> of <strong>${rankedAll.length}</strong> legal CC heroes &bull; Updated: <strong>${heroDataLastUpdated || 'N/A'}</strong> (${heroDataSourceStatus})</span>
        <span>In Danger Zone (750+ pts): <strong>${dangerCount}</strong></span>
    `;

    if (filtered.length === 0) {
        activeFeed.innerHTML = `<p style="color: var(--text-muted); grid-column: 1 / -1;">No active Classic Constructed heroes match those filters.</p>`;
        return;
    }

    activeFeed.innerHTML = filtered.map(h => {
        const pct = Math.min(100, Math.round((h.points / 1000) * 100));
        const remaining = Math.max(0, 1000 - h.points);
        const multVal = parseFloat(h.multiplier);
        const state = getHeroSimState(h.id);

        const ptGain = 100 * multVal;
        const callingGain = 50 * multVal;
        const pqGain = state.pqBase * multVal;

        const soloPT = Math.ceil(remaining / ptGain);
        const soloCalling = Math.ceil(remaining / callingGain);
        const soloPQ = pqGain > 0 ? Math.ceil(remaining / pqGain) : "∞";

        const isExpanded = expandedIds.has(h.id);

        let fillClass = 'fill-climbing';
        let badgeClass = 'badge-Unbanned';
        if (h.points >= 750) {
            fillClass = 'fill-danger';
            badgeClass = 'badge-Banned';
        } else if (h.points >= 400) {
            fillClass = 'fill-contender';
            badgeClass = 'badge-LL-CC';
        }

        return `
            <article class="entry-card ${isExpanded ? 'expanded' : ''}" data-hero-id="${h.id}" onclick="toggleCardExpand(this)">
                <div>
                    <div class="entry-header">
                        <div class="card-title"><span class="rank-num">#${h.rank}</span>${h.hero}</div>
                        <span class="badge ${badgeClass}">${h.points} / 1,000</span>
                    </div>
                    <div class="meta-row">${h.heroClass} &bull; Multiplier: ${h.multiplier}</div>

                    <div class="progress-wrapper">
                        <div class="progress-labels">
                            <span><strong>${pct}%</strong> to Living Legend</span>
                            <span>${remaining} pts remaining</span>
                        </div>
                        <div class="progress-track">
                            <div class="progress-fill ${fillClass}" style="width: ${pct}%;"></div>
                        </div>
                    </div>

                    <div class="weapon-tag"><span>Signature Weapon:</span> ${h.weapon}</div>
                </div>

                <div class="expand-hint">
                    <span>Click to simulate Pro Tour / Calling / PQ wins</span>
                    <span class="chevron">${isExpanded ? '&#9652;' : '&#9662;'}</span>
                </div>

                <div class="history-drawer" onclick="event.stopPropagation()">
                    <div class="history-metrics">
                        <div class="metric-row">
                            <span class="metric-label">Debut Release:</span>
                            <span class="metric-value">${h.debutSet}</span>
                        </div>
                        <div class="metric-row">
                            <span class="metric-label">Recent Highlight:</span>
                            <span class="metric-value">${h.recentHighlight}</span>
                        </div>
                    </div>

                    <div class="sim-box">
                        <div class="sim-header">
                            <span class="sim-title">Path to 1,000 Simulator (${h.multiplier})</span>
                            <button type="button" class="sim-reset-link" onclick="resetHeroSimulator('${h.id}')">Reset</button>
                        </div>

                        <div class="sim-solo-grid">
                            <div class="solo-pill">
                                <span class="solo-count">${soloPT}</span>
                                <span class="solo-label">Pro Tour / Worlds<br>(+${formatPts(ptGain)} ea)</span>
                            </div>
                            <div class="solo-pill">
                                <span class="solo-count">${soloCalling}</span>
                                <span class="solo-label">Calling / US Nats<br>(+${formatPts(callingGain)} ea)</span>
                            </div>
                            <div class="solo-pill">
                                <span class="solo-count" id="solo-pq-${h.id}">${soloPQ}</span>
                                <span class="solo-label">Pro Quests<br>(<span id="pq-gain-${h.id}">+${formatPts(pqGain)} pts/win</span>)</span>
                            </div>
                        </div>

                        <div class="sim-row">
                            <div class="sim-event-info">
                                <span class="sim-event-name">Pro Tour / Worlds Win</span>
                                <span class="sim-event-pts">100 base &times; ${h.multiplier} = +${formatPts(ptGain)} pts</span>
                            </div>
                            <div class="stepper">
                                <button type="button" class="step-btn" onclick="updateSimulator('${h.id}', 'pt', -1)">&minus;</button>
                                <span class="step-val" id="sim-pt-${h.id}">${state.pt}</span>
                                <button type="button" class="step-btn" onclick="updateSimulator('${h.id}', 'pt', 1)">+</button>
                            </div>
                        </div>

                        <div class="sim-row">
                            <div class="sim-event-info">
                                <span class="sim-event-name">The Calling / US Nats Win</span>
                                <span class="sim-event-pts">50 base &times; ${h.multiplier} = +${formatPts(callingGain)} pts</span>
                            </div>
                            <div class="stepper">
                                <button type="button" class="step-btn" onclick="updateSimulator('${h.id}', 'calling', -1)">&minus;</button>
                                <span class="step-val" id="sim-calling-${h.id}">${state.calling}</span>
                                <button type="button" class="step-btn" onclick="updateSimulator('${h.id}', 'calling', 1)">+</button>
                            </div>
                        </div>

                        <div class="sim-row">
                            <div class="sim-event-info">
                                <span class="sim-event-name">Pro Quest / RTN Win</span>
                                <span class="sim-event-pts">Base pts: <input type="number" class="pq-base-input" min="1" max="25" step="0.5" value="${state.pqBase}" onchange="updateSimulator('${h.id}', 'pqBase', this.value, true)"> &times; ${h.multiplier}</span>
                            </div>
                            <div class="stepper">
                                <button type="button" class="step-btn" onclick="updateSimulator('${h.id}', 'pq', -1)">&minus;</button>
                                <span class="step-val" id="sim-pq-${h.id}">${state.pq}</span>
                                <button type="button" class="step-btn" onclick="updateSimulator('${h.id}', 'pq', 1)">+</button>
                            </div>
                        </div>

                        <div class="sim-result-banner" id="sim-banner-${h.id}">
                            <div class="sim-result-top">
                                <span id="sim-total-${h.id}">${h.points} / 1,000 pts (+0)</span>
                                <span id="sim-status-${h.id}" style="color: var(--gold);">${remaining} pts short</span>
                            </div>
                            <div class="progress-track">
                                <div class="progress-fill ${fillClass}" id="sim-bar-${h.id}" style="width: ${pct}%;"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </article>
        `;
    }).join('');

    filtered.forEach(h => {
        if (expandedIds.has(h.id)) refreshSimulatorUI(h);
    });
}

activeResetBtn.addEventListener('click', () => {
    activeSearchInput.value = '';
    activeTierFilter.value = 'ALL';
    activeMultiplierFilter.value = 'ALL';
    activeSortOrder.value = 'POINTS_DESC';
    renderActiveFeed();
});

// Shared Expand Toggle
function toggleCardExpand(cardElement) {
    cardElement.classList.toggle('expanded');
    const chevron = cardElement.querySelector('.chevron');
    if (chevron) {
        chevron.innerHTML = cardElement.classList.contains('expanded') ? '&#9652;' : '&#9662;';
    }
}

// ============================================================================
// 7. ASYNC JSON DATA LOADER & INITIALIZATION
// ============================================================================
async function loadLivingLegendData() {
    try {
        const response = await fetch(`${HERO_DATA_URL}?v=${Date.now()}`);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        const data = await response.json();
        livingLegendHeroes = Array.isArray(data.ascendedHeroes) && data.ascendedHeroes.length > 0
            ? data.ascendedHeroes
            : fallbackHeroData.ascendedHeroes;
        activeClassicConstructedHeroes = Array.isArray(data.activeClassicConstructed) && data.activeClassicConstructed.length > 0
            ? data.activeClassicConstructed
            : fallbackHeroData.activeClassicConstructed;
        heroDataLastUpdated = data.lastUpdated || fallbackHeroData.lastUpdated;
        heroDataSourceStatus = "JSON Loaded";
    } catch (err) {
        console.warn("Could not fetch ./data/living-legend-heroes.json, using full fallback data:", err);
        livingLegendHeroes = fallbackHeroData.ascendedHeroes;
        activeClassicConstructedHeroes = fallbackHeroData.activeClassicConstructed;
        heroDataLastUpdated = fallbackHeroData.lastUpdated;
        heroDataSourceStatus = "Fallback (Serve via HTTP/Live Server for external JSON)";
    }

    renderLLFeed();
    renderActiveFeed();
}

// Event Listeners
searchInput.addEventListener('input', renderFeed);
formatFilter.addEventListener('change', renderFeed);
statusFilter.addEventListener('change', renderFeed);
targetDate.addEventListener('change', renderFeed);
startDate.addEventListener('change', renderFeed);
endDate.addEventListener('change', renderFeed);

llSearchInput.addEventListener('input', renderLLFeed);
llFormatFilter.addEventListener('change', renderLLFeed);
llSortOrder.addEventListener('change', renderLLFeed);
llAsOfDate.addEventListener('change', renderLLFeed);

activeSearchInput.addEventListener('input', renderActiveFeed);
activeTierFilter.addEventListener('change', renderActiveFeed);
activeMultiplierFilter.addEventListener('change', renderActiveFeed);
activeSortOrder.addEventListener('change', renderActiveFeed);

// Initialize
populateDatePresets();
renderFeed();
loadLivingLegendData();