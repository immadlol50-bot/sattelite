import React, { useState, useEffect, useRef } from 'react'; // Imports React core and essential hooks (useState, useEffect, useRef)

const PALETTE = { // Defines the botanical earth-tone & deep jungle color palette constants
    jungle950: '#0B1F16', // Deep jungle night primary background
    jungle900: '#10291D', // Rich canopy shadow surface
    jungle800: '#143324', // Forest moss elevated card surface
    canopyEmerald: '#2D6A4F', // Canopy emerald mid-tone accent
    canopyMint: '#52B788', // Leaf mint vibrant highlight green
    canopyLight: '#95D5B2', // Soft sunlit leaf tint
    earthSand: '#D4A373', // Warm terracotta earth sand accent
    earthAmber: '#E9C46A', // Sunlit amber highlight tone
    earthCream: '#F4F7F2', // Soft botanical cream primary text
    sdg15Green: '#56C02B', // Official UN SDG 15 bright green
    sdg15Dark: '#3F7E44', // Official UN SDG 15 deep green
}; // Closes PALETTE constant object

const WILDLIFE_SPECIES = [ // Array of 5 endangered wildlife species featured in the canopy and map demo
    { // Species 1: Snow Leopard
        id: 'leopard', // Unique species identifier
        name: 'Snow Leopard', // Common species name
        scientific: 'Panthera uncia', // Scientific binomial name
        collarId: 'FL-SAT-01', // Assigned FAUNALINK GPS collar ID
        habitat: 'Sagarmatha Alpine Zone', // Primary protected reserve habitat
        status: 'INSIDE GEOFENCE', // Current geofence status label
        coords: '27.9881° N, 86.9250° E', // Simulated GPS coordinates
        battery: '98% (Solar)', // Secondary solar battery charge level
        accent: '#95D5B2', // Card highlight color
    }, // Closes Snow Leopard object
    { // Species 2: Red Panda
        id: 'panda', // Unique species identifier
        name: 'Red Panda', // Common species name
        scientific: 'Ailurus fulgens', // Scientific binomial name
        collarId: 'FL-SAT-02', // Assigned FAUNALINK GPS collar ID
        habitat: 'Langtang Cloud Forest', // Primary protected reserve habitat
        status: 'INSIDE GEOFENCE', // Current geofence status label
        coords: '28.2136° N, 85.5528° E', // Simulated GPS coordinates
        battery: '95% (Solar)', // Secondary solar battery charge level
        accent: '#D4A373', // Card highlight color
    }, // Closes Red Panda object
    { // Species 3: Bengal Tiger
        id: 'tiger', // Unique species identifier
        name: 'Bengal Tiger', // Common species name
        scientific: 'Panthera tigris tigris', // Scientific binomial name
        collarId: 'FL-SAT-03', // Assigned FAUNALINK GPS collar ID
        habitat: 'Chitwan Core Buffer', // Primary protected reserve habitat
        status: 'NEAR BUFFER EDGE', // Current geofence status label
        coords: '27.5291° N, 84.3542° E', // Simulated GPS coordinates
        battery: '99% (Solar)', // Secondary solar battery charge level
        accent: '#E9C46A', // Card highlight color
    }, // Closes Bengal Tiger object
    { // Species 4: Asian Elephant
        id: 'elephant', // Unique species identifier
        name: 'Asian Elephant', // Common species name
        scientific: 'Elephas maximus', // Scientific binomial name
        collarId: 'FL-SAT-04', // Assigned FAUNALINK GPS collar ID
        habitat: 'Bardia–Khata Corridor', // Primary protected reserve habitat
        status: 'INSIDE GEOFENCE', // Current geofence status label
        coords: '28.4512° N, 81.3210° E', // Simulated GPS coordinates
        battery: '96% (Solar)', // Secondary solar battery charge level
        accent: '#52B788', // Card highlight color
    }, // Closes Asian Elephant object
    { // Species 5: Great Hornbill
        id: 'hornbill', // Unique species identifier
        name: 'Great Hornbill', // Common species name
        scientific: 'Buceros bicornis', // Scientific binomial name
        collarId: 'FL-SAT-05', // Assigned FAUNALINK GPS collar ID
        habitat: 'Terai Canopy Reserve', // Primary protected reserve habitat
        status: 'INSIDE GEOFENCE', // Current geofence status label
        coords: '27.4820° N, 84.8812° E', // Simulated GPS coordinates
        battery: '94% (Solar)', // Secondary solar battery charge level
        accent: '#E9C46A', // Card highlight color
    }, // Closes Great Hornbill object
]; // Closes WILDLIFE_SPECIES array

const DEFAULT_INNOVATORS = [ // Default team member profiles (customizable via UI and persisted in localStorage)
    { // Innovator 1
        id: 'inv-1', // Unique member ID
        name: 'Aarav Sharma', // Member full name
        age: 16, // Member age
        role: 'Satellite & ESP32 Lead', // Member project role
        bio: 'Architected the ESP32 geofencing logic, GPS coordinate parser, and satellite packet relay pipeline.', // Short member bio
        photo: '', // Optional uploaded or URL image string
    }, // Closes Innovator 1
    { // Innovator 2
        id: 'inv-2', // Unique member ID
        name: 'Lipi Gurung', // Member full name
        age: 16, // Member age
        role: 'UI/UX & Conservation Lead', // Member project role
        bio: 'Designed the FAUNALINK botanical interface, SDG 15 alignment, and real-time ranger alert workflows.', // Short member bio
        photo: '', // Optional uploaded or URL image string
    }, // Closes Innovator 2
    { // Innovator 3
        id: 'inv-3', // Unique member ID
        name: 'Rohan Thapa', // Member full name
        age: 17, // Member age
        role: 'Hardware & Solar Engineer', // Member project role
        bio: 'Integrated the DHT11 environmental self-monitoring module and solar-charged secondary battery circuit.', // Short member bio
        photo: '', // Optional uploaded or URL image string
    }, // Closes Innovator 3
    { // Innovator 4
        id: 'inv-4', // Unique member ID
        name: 'Ananya Shrestha', // Member full name
        age: 15, // Member age
        role: 'Ground Station & Data Lead', // Member project role
        bio: 'Built the ground receiver bridge and wildlife corridor conflict analytics for remote forest reserves.', // Short member bio
        photo: '', // Optional uploaded or URL image string
    }, // Closes Innovator 4
]; // Closes DEFAULT_INNOVATORS array

const HARDWARE_TOOLS = [ // Array of the 4 FAUNALINK hardware tools from the presentation
    { // Tool 1: ESP32
        tag: 'CORE CONTROLLER', // Category tag
        name: 'ESP32 Microcontroller', // Hardware component name
        detail: 'Controls the system and processes real-time GPS data along with geofencing boundary checks.', // Exact PPT description
        borderColor: '#52B788', // Accent border hex
    }, // Closes Tool 1
    { // Tool 2: GPS Module
        tag: 'POSITIONING', // Category tag
        name: 'GPS Module', // Hardware component name
        detail: "Tracks the animal's real-time location even in deep forest areas with zero mobile network.", // Exact PPT description
        borderColor: '#E9C46A', // Accent border hex
    }, // Closes Tool 2
    { // Tool 3: DHT11
        tag: 'SELF-MONITORING', // Category tag
        name: 'DHT11 Sensor', // Hardware component name
        detail: 'Monitors satellite internal environment humidity and temperature for autonomous health diagnostics.', // Exact PPT description
        borderColor: '#D4A373', // Accent border hex
    }, // Closes Tool 3
    { // Tool 4: Solar Panel
        tag: 'SECONDARY POWER', // Category tag
        name: 'Solar Panel System', // Hardware component name
        detail: 'Part of the secondary battery system ensuring continuous multi-year satellite operation.', // Exact PPT description
        borderColor: '#56C02B', // Accent border hex
    }, // Closes Tool 4
]; // Closes HARDWARE_TOOLS array

const PROJECT_GOALS = [ // Array of the 5 Project Goals from the presentation
    { num: '01', title: 'Geofence Alerts', desc: 'Instant satellite alerts the moment an animal crosses protected reserve borders.', color: '#52B788' }, // Goal 1
    { num: '02', title: 'Reduce Conflicts', desc: 'Early warnings to nearby communities prevent human and wildlife conflicts.', color: '#E9C46A' }, // Goal 2
    { num: '03', title: 'Anti-Poaching Support', desc: 'Live coordinates assist rangers in intercepting poaching threats proactively.', color: '#F43F5E' }, // Goal 3
    { num: '04', title: 'Smart Land Planning', desc: 'Migration telemetry guides wildlife corridors and sustainable forest zoning.', color: '#D4A373' }, // Goal 4
    { num: '05', title: 'Track Invasives', desc: 'Monitors ecosystem shifts and invasive species pressures on native habitats.', color: '#56C02B' }, // Goal 5
]; // Closes PROJECT_GOALS array

const KEY_FEATURES = [ // Array of the 8 Key Features from the presentation
    'Tracks wildlife in real time across vast ecosystems.', // Feature 1
    'Sends immediate alerts when an animal leaves its geofence.', // Feature 2
    'Helps prevent human and wildlife conflict near buffer zones.', // Feature 3
    'Assists researchers in studying animal movement and migration.', // Feature 4
    'Works in remote forests where there is no mobile network.', // Feature 5
    'Self-monitoring system via onboard DHT11 temperature & humidity telemetry.', // Feature 6
    'Secondary battery system powered by high-efficiency solar panels.', // Feature 7
    'End-to-end satellite-to-ground station relay directly to client app.', // Feature 8
]; // Closes KEY_FEATURES array

function AnimalSvg({ id, className = 'w-16 h-16' }) { // Reusable custom vector illustration component for each of the 5 wildlife species
    switch (id) { // Selects vector artwork based on species ID
        case 'leopard': // Renders Snow Leopard SVG
            return ( // Returns JSX SVG element
                <svg className={className} viewBox="0 0 100 100" fill="none"> {/* Snow Leopard vector container */}
                    <circle cx="26" cy="28" r="11" fill="#CBD5E1" stroke="#334155" strokeWidth="3" /> {/* Left ear */}
                    <circle cx="74" cy="28" r="11" fill="#CBD5E1" stroke="#334155" strokeWidth="3" /> {/* Right ear */}
                    <ellipse cx="50" cy="54" rx="32" ry="29" fill="#E2E8F0" stroke="#334155" strokeWidth="3" /> {/* Leopard head */}
                    <circle cx="34" cy="40" r="3" fill="#475569" /> {/* Rosette spot left */}
                    <circle cx="66" cy="40" r="3" fill="#475569" /> {/* Rosette spot right */}
                    <circle cx="38" cy="52" r="4" fill="#0F172A" /> {/* Left eye */}
                    <circle cx="62" cy="52" r="4" fill="#0F172A" /> {/* Right eye */}
                    <circle cx="39" cy="51" r="1.4" fill="#FFFFFF" /> {/* Left eye catchlight */}
                    <circle cx="63" cy="51" r="1.4" fill="#FFFFFF" /> {/* Right eye catchlight */}
                    <polygon points="45,62 55,62 50,68" fill="#F43F5E" /> {/* Pink nose */}
                    <path d="M41 72 Q50 78 59 72" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" /> {/* Mouth curve */}
                    <rect x="30" y="80" width="40" height="7" rx="3.5" fill="#52B788" /> {/* Satellite tracking collar */}
                </svg> // Closes Snow Leopard SVG
            ); // Ends Snow Leopard return
        case 'panda': // Renders Red Panda SVG
            return ( // Returns JSX SVG element
                <svg className={className} viewBox="0 0 100 100" fill="none"> {/* Red Panda vector container */}
                    <polygon points="18,36 28,14 42,28" fill="#C2410C" stroke="#431407" strokeWidth="2.5" /> {/* Left pointed ear */}
                    <polygon points="82,36 72,14 58,28" fill="#C2410C" stroke="#431407" strokeWidth="2.5" /> {/* Right pointed ear */}
                    <ellipse cx="50" cy="55" rx="33" ry="28" fill="#EA580C" stroke="#431407" strokeWidth="2.5" /> {/* Rusty red fur head */}
                    <ellipse cx="35" cy="56" rx="10" ry="8" fill="#FFF7ED" /> {/* White left cheek patch */}
                    <ellipse cx="65" cy="56" rx="10" ry="8" fill="#FFF7ED" /> {/* White right cheek patch */}
                    <circle cx="37" cy="51" r="3.8" fill="#1C1917" /> {/* Left eye */}
                    <circle cx="63" cy="51" r="3.8" fill="#1C1917" /> {/* Right eye */}
                    <ellipse cx="50" cy="65" rx="11" ry="8" fill="#FFF7ED" /> {/* White muzzle */}
                    <circle cx="50" cy="62" r="3.5" fill="#1C1917" /> {/* Dark nose */}
                    <rect x="31" y="80" width="38" height="7" rx="3.5" fill="#E9C46A" /> {/* Sunlit amber collar */}
                </svg> // Closes Red Panda SVG
            ); // Ends Red Panda return
        case 'tiger': // Renders Bengal Tiger SVG
            return ( // Returns JSX SVG element
                <svg className={className} viewBox="0 0 100 100" fill="none"> {/* Bengal Tiger vector container */}
                    <circle cx="25" cy="30" r="10" fill="#F59E0B" stroke="#451A03" strokeWidth="3" /> {/* Left ear */}
                    <circle cx="75" cy="30" r="10" fill="#F59E0B" stroke="#451A03" strokeWidth="3" /> {/* Right ear */}
                    <ellipse cx="50" cy="55" rx="33" ry="29" fill="#F59E0B" stroke="#451A03" strokeWidth="3" /> {/* Golden tiger head */}
                    <path d="M50 28 V38 M42 30 V36 M58 30 V36" stroke="#1C1917" strokeWidth="3" strokeLinecap="round" /> {/* Forehead stripes */}
                    <path d="M20 50 H30 M70 50 H80" stroke="#1C1917" strokeWidth="3" strokeLinecap="round" /> {/* Cheek stripes */}
                    <circle cx="38" cy="51" r="4" fill="#1C1917" /> {/* Left eye */}
                    <circle cx="62" cy="51" r="4" fill="#1C1917" /> {/* Right eye */}
                    <ellipse cx="50" cy="66" rx="12" ry="9" fill="#FEF3C7" /> {/* Cream muzzle */}
                    <polygon points="45,61 55,61 50,67" fill="#DC2626" /> {/* Tiger nose */}
                    <rect x="30" y="81" width="40" height="7" rx="3.5" fill="#52B788" /> {/* GPS collar */}
                </svg> // Closes Bengal Tiger SVG
            ); // Ends Bengal Tiger return
        case 'elephant': // Renders Asian Elephant SVG
            return ( // Returns JSX SVG element
                <svg className={className} viewBox="0 0 100 100" fill="none"> {/* Asian Elephant vector container */}
                    <ellipse cx="22" cy="50" rx="15" ry="22" fill="#64748B" stroke="#1E293B" strokeWidth="3" /> {/* Left ear */}
                    <ellipse cx="78" cy="50" rx="15" ry="22" fill="#64748B" stroke="#1E293B" strokeWidth="3" /> {/* Right ear */}
                    <circle cx="50" cy="48" r="26" fill="#94A3B8" stroke="#1E293B" strokeWidth="3" /> {/* Elephant head */}
                    <circle cx="40" cy="44" r="3.5" fill="#0F172A" /> {/* Left eye */}
                    <circle cx="60" cy="44" r="3.5" fill="#0F172A" /> {/* Right eye */}
                    <path d="M35 62 Q28 70 34 74" stroke="#FEF9C3" strokeWidth="3.5" strokeLinecap="round" /> {/* Left tusk */}
                    <path d="M65 62 Q72 70 66 74" stroke="#FEF9C3" strokeWidth="3.5" strokeLinecap="round" /> {/* Right tusk */}
                    <path d="M44 56 Q50 86 60 82 Q64 78 56 74 Q52 72 55 56" fill="#94A3B8" stroke="#1E293B" strokeWidth="3" /> {/* Curled trunk */}
                </svg> // Closes Asian Elephant SVG
            ); // Ends Asian Elephant return
        default: // Renders Great Hornbill SVG
            return ( // Returns JSX SVG element
                <svg className={className} viewBox="0 0 100 100" fill="none"> {/* Great Hornbill vector container */}
                    <circle cx="46" cy="52" r="24" fill="#1E293B" stroke="#0F172A" strokeWidth="3" /> {/* Dark plumage head */}
                    <path d="M32 32 Q55 18 76 34 L62 42 Q45 34 32 32 Z" fill="#E9C46A" stroke="#78350F" strokeWidth="2.5" /> {/* Golden casque crest */}
                    <path d="M54 44 Q84 44 92 56 Q72 60 52 56 Z" fill="#FACC15" stroke="#78350F" strokeWidth="2.5" /> {/* Curved yellow bill */}
                    <circle cx="43" cy="48" r="4.5" fill="#F43F5E" /> {/* Red iris ring */}
                    <circle cx="43" cy="48" r="2" fill="#0F172A" /> {/* Pupil */}
                    <path d="M30 68 Q46 76 62 68" stroke="#F4F7F2" strokeWidth="4" strokeLinecap="round" /> {/* White neck collar */}
                </svg> // Closes Great Hornbill SVG
            ); // Ends Great Hornbill return
    } // Ends switch statement
} // Closes AnimalSvg component

function IntroLoader({ visible, onComplete }) { // Fullscreen Leaf Canopy + Pop-Out Animals Loading Splash Screen
    const [progress, setProgress] = useState(0); // Tracks loading percentage from 0 to 100
    const [statusIndex, setStatusIndex] = useState(0); // Tracks current loading status message index
    const statuses = [ // Array of sequential status messages displayed during splash animation
        'Awakening Forest Canopy Sensors...', // Step 1 message
        'Linking GPS Geofence Collars...', // Step 2 message
        'Aligning FAUNALINK Orbital Relay...', // Step 3 message
        'Ready — Theme: Restore Earth', // Step 4 message
    ]; // Closes statuses array

    useEffect(() => { // Effect driving the smooth progress bar and auto-dismiss timer
        if (!visible) return; // Does nothing when loader is hidden
        setProgress(0); // Resets progress bar to 0% whenever loader opens
        setStatusIndex(0); // Resets status message to first step
        const interval = setInterval(() => { // Starts 45ms timer incrementing progress
            setProgress((prev) => { // Updates progress state functionally
                const next = prev + 2.5; // Increments progress by 2.5% per tick (~1.8s total)
                if (next >= 25 && next < 50) setStatusIndex(1); // Advances to status 2 at 25%
                if (next >= 50 && next < 80) setStatusIndex(2); // Advances to status 3 at 50%
                if (next >= 80) setStatusIndex(3); // Advances to final status at 80%
                if (next >= 100) { // Checks if loading reached 100%
                    clearInterval(interval); // Clears interval timer
                    setTimeout(() => onComplete(), 420); // Smoothly fades out loader after brief pause
                    return 100; // Caps progress at 100%
                } // Closes completion check
                return next; // Returns updated progress value
            }); // Closes setProgress callback
        }, 45); // Runs every 45 milliseconds
        return () => clearInterval(interval); // Cleans up interval on unmount or visibility change
    }, [visible, onComplete]); // Re-runs when visible or onComplete changes

    if (!visible) return null; // Unmounts splash overlay once dismissed

    return ( // Renders fullscreen botanical splash screen JSX
        <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden px-6" style={{ backgroundColor: PALETTE.jungle950 }}> {/* Fullscreen deep jungle overlay */}
            <svg className="absolute -top-10 -left-10 w-72 sm:w-96 h-72 sm:h-96 opacity-45 animate-pulse pointer-events-none" style={{ color: PALETTE.canopyEmerald }} viewBox="0 0 300 300" fill="currentColor"> {/* Top-left botanical monstera leaf */}
                <path d="M10,10 C95,15 175,65 225,165 C150,155 115,120 95,90 C90,125 110,165 155,205 C95,195 60,155 45,120 C35,155 55,205 95,245 C35,215 5,140 10,10 Z" /> {/* Leaf silhouette path */}
            </svg> {/* Closes top-left leaf */}
            <svg className="absolute -top-8 -right-10 w-72 sm:w-96 h-72 sm:h-96 opacity-35 animate-pulse pointer-events-none" style={{ color: PALETTE.canopyMint }} viewBox="0 0 300 300" fill="currentColor"> {/* Top-right fern frond */}
                <path d="M290,10 C205,20 130,75 80,180 C150,165 185,130 210,95 C210,135 185,175 135,215 C195,200 235,160 255,120 C265,160 240,210 195,250 C265,215 300,140 290,10 Z" /> {/* Fern silhouette path */}
            </svg> {/* Closes top-right leaf */}
            <svg className="absolute -bottom-6 left-0 w-full h-44 pointer-events-none" style={{ color: PALETTE.jungle800 }} preserveAspectRatio="none" viewBox="0 0 1200 180" fill="currentColor"> {/* Bottom canopy bush silhouette */}
                <path d="M0,180 L0,85 Q110,20 220,95 Q330,15 450,90 Q580,20 700,95 Q830,15 960,90 Q1080,30 1200,85 L1200,180 Z" /> {/* Undulating foliage contour */}
            </svg> {/* Closes bottom foliage */}

            <div className="relative z-10 max-w-2xl w-full text-center space-y-6"> {/* Centered foreground content stack */}
                <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full border text-xs font-mono" style={{ backgroundColor: PALETTE.jungle800, borderColor: 'rgba(82,183,136,0.4)', color: PALETTE.earthAmber }}> {/* Theme badge */}
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" /> {/* Pulsing indicator */}
                    <span>THEME: RESTORE EARTH // UN SDG NO. 15</span> {/* Badge text */}
                </div> {/* Closes theme badge */}

                <div> {/* Title & subtitle block */}
                    <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight" style={{ color: PALETTE.earthCream }}> {/* Main FAUNALINK heading */}
                        FAUNA<span style={{ color: PALETTE.canopyMint }}>LINK</span> {/* Highlighted LINK suffix */}
                    </h1> {/* Closes heading */}
                    <p className="text-sm sm:text-base mt-2" style={{ color: PALETTE.canopyLight }}>Wildlife Tracking System Using Satellite Communication</p> {/* Mission subtitle */}
                </div> {/* Closes title block */}

                <div className="grid grid-cols-5 gap-2 sm:gap-4 items-end pt-4 pb-2 px-2"> {/* Row of 5 animals popping out from behind leaves */}
                    {WILDLIFE_SPECIES.map((animal, idx) => { // Maps over each species to render staggered pop-out animation
                        const isPopped = progress >= idx * 16 + 8; // Triggers pop-out sequentially as progress bar fills
                        return ( // Returns animated animal + leaf cluster
                            <div key={animal.id} className="relative flex flex-col items-center"> {/* Individual species column */}
                                <div className="transition-all duration-500 ease-out" style={{ transform: isPopped ? 'translateY(0px) scale(1)' : 'translateY(42px) scale(0.45)', opacity: isPopped ? 1 : 0 }}> {/* Spring pop-out transform */}
                                    <AnimalSvg id={animal.id} className="w-14 h-14 sm:w-20 sm:h-20 drop-shadow-xl" /> {/* Species SVG avatar */}
                                </div> {/* Closes animated avatar wrapper */}
                                <div className="w-full h-5 -mt-2 rounded-t-full border-t" style={{ backgroundColor: PALETTE.canopyEmerald, borderColor: PALETTE.canopyMint }} /> {/* Foreground leaf mound */}
                                <span className="text-[10px] font-mono mt-1 truncate max-w-full" style={{ color: PALETTE.earthSand }}>{animal.name.split(' ')[1] || animal.name}</span> {/* Short species label */}
                            </div> // Closes species column
                        ); // Ends map return
                    })} {/* Closes species map */}
                </div> {/* Closes 5-animal pop-out row */}

                <div className="max-w-md mx-auto space-y-2"> {/* Progress bar and Skip button */}
                    <div className="w-full h-2.5 rounded-full overflow-hidden border" style={{ backgroundColor: PALETTE.jungle800, borderColor: 'rgba(82,183,136,0.35)' }}> {/* Progress track */}
                        <div className="h-full transition-all duration-150" style={{ width: `${progress}%`, background: `linear-gradient(90deg, ${PALETTE.canopyEmerald}, ${PALETTE.canopyMint}, ${PALETTE.earthAmber})` }} /> {/* Gradient progress fill */}
                    </div> {/* Closes progress track */}
                    <div className="flex items-center justify-between text-[11px] font-mono" style={{ color: PALETTE.canopyLight }}> {/* Status & skip row */}
                        <span>{statuses[statusIndex]}</span> {/* Current loading status message */}
                        <button onClick={onComplete} className="underline hover:opacity-80" style={{ color: PALETTE.earthSand }}>Skip Intro &rarr;</button> {/* Immediate dismiss button */}
                    </div> {/* Closes status row */}
                </div> {/* Closes progress container */}
            </div> {/* Closes centered foreground stack */}
        </div> // Closes fullscreen overlay
    ); // Ends IntroLoader JSX return
} // Closes IntroLoader component

function Navbar({ activePage, onNavigate, onReplayIntro }) { // Sticky top navigation bar across all 6 pages
    const [mobileOpen, setMobileOpen] = useState(false); // Controls mobile hamburger menu drawer state
    const navItems = [ // Defines the 6 required pages in exact order
        { id: 'home', label: 'Home' }, // Page 1
        { id: 'innovators', label: 'Innovators' }, // Page 2
        { id: 'problem', label: 'Problem' }, // Page 3
        { id: 'sdg', label: 'SDG' }, // Page 4
        { id: 'demonstration', label: 'Project Demonstration' }, // Page 5
        { id: 'impact', label: 'Impact' }, // Page 6
    ]; // Closes navItems array

    const handleSelect = (pageId) => { // Handles page selection and closes mobile drawer
        onNavigate(pageId); // Calls parent navigation handler
        setMobileOpen(false); // Collapses mobile menu
    }; // Closes handleSelect

    return ( // Renders sticky header JSX
        <header className="sticky top-0 z-50 border-b backdrop-blur-md" style={{ backgroundColor: 'rgba(20, 51, 36, 0.88)', borderColor: 'rgba(82, 183, 136, 0.25)' }}> {/* Sticky glass header */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between"> {/* Header flex container */}
                <button onClick={() => handleSelect('home')} className="flex items-center space-x-3 text-left group"> {/* Brand logo button */}
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center border transition" style={{ backgroundColor: 'rgba(82,183,136,0.16)', borderColor: 'rgba(82,183,136,0.5)' }}> {/* Botanical satellite badge */}
                        <svg className="w-6 h-6" style={{ color: PALETTE.canopyMint }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9"> {/* Leaf + Satellite icon */}
                            <path d="M12 22c4.5-3 7-7.5 7-13-5.5 0-10 2.5-13 7 1.5 2.5 3.5 4.5 6 6z" strokeLinecap="round" strokeLinejoin="round" /> {/* Leaf outline */}
                            <path d="M12 22V11" strokeLinecap="round" /> {/* Leaf vein */}
                            <circle cx="18" cy="6" r="2.5" stroke={PALETTE.earthAmber} /> {/* Satellite node */}
                            <path d="M14 4l6 4" stroke={PALETTE.earthAmber} strokeLinecap="round" /> {/* Solar wing line */}
                        </svg> {/* Closes SVG */}
                    </div> {/* Closes icon badge */}
                    <div> {/* Brand text block */}
                        <div className="flex items-center space-x-1.5"> {/* Name + SDG 15 pill */}
                            <span className="font-mono font-bold tracking-wider text-base sm:text-lg" style={{ color: PALETTE.earthCream }}>FAUNA<span style={{ color: PALETTE.canopyMint }}>LINK</span></span> {/* Brand name */}
                            <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded" style={{ backgroundColor: PALETTE.sdg15Green, color: PALETTE.jungle950 }}>SDG 15</span> {/* SDG 15 badge */}
                        </div> {/* Closes name row */}
                        <p className="text-[10px] font-mono hidden sm:block" style={{ color: PALETTE.earthSand }}>THEME: RESTORE EARTH</p> {/* Theme subtitle */}
                    </div> {/* Closes brand text block */}
                </button> {/* Closes brand button */}

                <nav className="hidden lg:flex items-center space-x-1 text-sm font-medium"> {/* Desktop navigation bar */}
                    {navItems.map((item) => { // Maps over the 6 navigation pages
                        const isActive = activePage === item.id; // Checks if this item is the active route
                        return ( // Returns navigation button
                            <button key={item.id} onClick={() => handleSelect(item.id)} className="px-3.5 py-2 rounded-lg transition flex items-center space-x-1.5" style={{ backgroundColor: isActive ? 'rgba(82,183,136,0.22)' : 'transparent', color: isActive ? PALETTE.earthCream : PALETTE.canopyLight, border: isActive ? '1px solid rgba(82,183,136,0.45)' : '1px solid transparent' }}> {/* Styled page button */}
                                {item.id === 'demonstration' && <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />} {/* Live dot on Demonstration */}
                                <span>{item.label}</span> {/* Page label */}
                            </button> // Closes navigation button
                        ); // Ends map return
                    })} {/* Closes navItems map */}
                </nav> {/* Closes desktop nav */}

                <div className="flex items-center space-x-2"> {/* Right action buttons */}
                    <button onClick={onReplayIntro} className="hidden sm:inline-flex items-center px-3 py-2 rounded-xl border font-mono text-xs transition hover:opacity-90" style={{ backgroundColor: PALETTE.jungle900, borderColor: 'rgba(233,196,106,0.45)', color: PALETTE.earthAmber }}> {/* Replay Intro button */}
                        &#8635; Replay Intro {/* Label */}
                    </button> {/* Closes Replay Intro button */}
                    <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2 rounded-lg border" style={{ borderColor: 'rgba(82,183,136,0.35)', color: PALETTE.canopyLight }} aria-label="Toggle Menu"> {/* Mobile hamburger button */}
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={mobileOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} /></svg> {/* Hamburger / Close SVG */}
                    </button> {/* Closes mobile toggle */}
                </div> {/* Closes right action buttons */}
            </div> {/* Closes header container */}

            {mobileOpen && ( // Conditionally renders mobile dropdown navigation
                <div className="lg:hidden border-t px-4 py-3 space-y-1.5" style={{ backgroundColor: PALETTE.jungle900, borderColor: 'rgba(82,183,136,0.25)' }}> {/* Mobile menu container */}
                    {navItems.map((item) => ( // Renders each page link for touch devices
                        <button key={item.id} onClick={() => handleSelect(item.id)} className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium block" style={{ backgroundColor: activePage === item.id ? 'rgba(82,183,136,0.22)' : 'transparent', color: activePage === item.id ? PALETTE.earthCream : PALETTE.canopyLight }}> {/* Mobile route button */}
                            {item.label} {/* Page name */}
                        </button> // Closes mobile route button
                    ))} {/* Closes mobile links map */}
                    <button onClick={() => { setMobileOpen(false); onReplayIntro(); }} className="w-full text-left px-3 py-2 rounded-lg text-xs font-mono" style={{ color: PALETTE.earthAmber }}>&#8635; Replay Leaf &amp; Animals Intro</button> {/* Mobile replay button */}
                </div> // Closes mobile drawer
            )} {/* Ends conditional mobile menu */}
        </header> // Closes header
    ); // Ends Navbar JSX return
} // Closes Navbar component

function HomePage({ onNavigate, onSelectAnimal }) { // PAGE 1: Home page with parallax leaf background, pop-out animals, and 4 hardware tools
    const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 }); // Stores subtle mouse parallax offset for background leaves
    const [activeAnimalId, setActiveAnimalId] = useState('tiger'); // Tracks which wildlife card is currently popped out

    const handleMouseMove = (e) => { // Updates parallax offset smoothly on pointer movement
        const x = ((e.clientX / window.innerWidth) - 0.5) * 24; // Calculates horizontal shift (-12px to +12px)
        const y = ((e.clientY / window.innerHeight) - 0.5) * 18; // Calculates vertical shift (-9px to +9px)
        setMouseOffset({ x, y }); // Updates parallax state
    }; // Closes handleMouseMove

    return ( // Renders Home page JSX
        <section onMouseMove={handleMouseMove} className="relative overflow-hidden py-12 lg:py-16 min-h-[calc(100vh-4rem)]" style={{ background: `linear-gradient(180deg, ${PALETTE.jungle950} 0%, ${PALETTE.jungle900} 55%, ${PALETTE.jungle950} 100%)` }}> {/* Full-bleed forest gradient section */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden select-none" style={{ transform: `translate3d(${mouseOffset.x}px, ${mouseOffset.y}px, 0)`, transition: 'transform 0.25s ease-out' }}> {/* Parallax botanical leaf layer */}
                <div className="absolute -top-24 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-20" style={{ backgroundColor: PALETTE.canopyMint }} /> {/* Ambient mint sunlight glow */}
                <div className="absolute top-1/3 right-10 w-80 h-80 rounded-full blur-3xl opacity-15" style={{ backgroundColor: PALETTE.earthSand }} /> {/* Ambient terracotta earth glow */}
                <svg className="absolute -top-8 -left-10 w-72 sm:w-96 h-72 sm:h-96 opacity-50" style={{ color: PALETTE.canopyEmerald }} viewBox="0 0 300 300" fill="currentColor"> {/* Top-left monstera leaf */}
                    <path d="M10,10 C90,15 170,65 220,160 C150,155 115,120 95,90 C90,125 110,165 155,205 C95,195 60,155 45,120 C35,155 55,205 95,245 C35,215 5,140 10,10 Z" /> {/* Leaf vector */}
                </svg> {/* Closes top-left leaf */}
                <svg className="absolute -top-6 -right-12 w-80 sm:w-[420px] h-80 sm:h-[420px] opacity-45" style={{ color: PALETTE.canopyEmerald }} viewBox="0 0 320 320" fill="currentColor"> {/* Top-right fern leaf */}
                    <path d="M310,10 C220,25 140,85 85,190 C155,175 190,140 215,105 C215,145 190,185 140,225 C205,210 245,170 265,130 C275,170 250,220 205,260 C275,225 315,145 310,10 Z" /> {/* Fern vector */}
                </svg> {/* Closes top-right leaf */}
                <svg className="absolute -bottom-10 left-0 w-full h-44 opacity-85" style={{ color: PALETTE.jungle800 }} preserveAspectRatio="none" viewBox="0 0 1200 180" fill="currentColor"> {/* Bottom canopy foliage silhouette */}
                    <path d="M0,180 L0,95 Q90,35 180,105 Q270,25 380,95 Q490,30 600,100 Q720,20 840,95 Q960,30 1080,95 Q1140,60 1200,90 L1200,180 Z" /> {/* Foliage contour */}
                </svg> {/* Closes bottom foliage */}
            </div> {/* Closes parallax layer */}

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"> {/* Foreground Home container */}
                <div className="text-center max-w-4xl mx-auto space-y-5"> {/* Hero headline block */}
                    <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full border text-xs font-mono" style={{ backgroundColor: 'rgba(20,51,36,0.85)', borderColor: 'rgba(212,163,115,0.45)', color: PALETTE.earthAmber }}> {/* Theme pill */}
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" /> {/* Pulsing indicator */}
                        <span>FAUNALINK // THEME: RESTORE EARTH // UN SDG NO. 15</span> {/* Pill label */}
                    </div> {/* Closes pill */}
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight" style={{ color: PALETTE.earthCream }}> {/* Main hero heading */}
                        FAUNALINK:<br /> {/* Brand headline */}
                        <span className="bg-clip-text text-transparent" style={{ backgroundImage: `linear-gradient(90deg, ${PALETTE.canopyMint}, ${PALETTE.earthAmber}, ${PALETTE.earthSand})` }}>Wildlife Tracking Using Satellite Communication.</span> {/* Gradient tagline */}
                    </h1> {/* Closes heading */}
                    <p className="text-base sm:text-lg max-w-2xl mx-auto leading-relaxed" style={{ color: PALETTE.canopyLight }}> {/* Presentation summary */}
                        Fragile species are collapsing unnoticed due to deforestation, pollution, poaching, and invasive threats. FAUNALINK delivers real-time GPS geofence alerts via satellite—even in remote forests without mobile networks.
                    </p> {/* Closes summary */}
                    <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2"> {/* Hero action buttons */}
                        <button onClick={() => onNavigate('demonstration')} className="px-6 py-3.5 rounded-xl font-bold text-sm transition shadow-xl hover:opacity-95" style={{ backgroundColor: PALETTE.canopyMint, color: PALETTE.jungle950 }}> {/* Primary map button */}
                            Open Geofence Map Demo &rarr; {/* Button label */}
                        </button> {/* Closes primary button */}
                        <button onClick={() => onNavigate('problem')} className="px-5 py-3.5 rounded-xl border font-semibold text-sm transition hover:opacity-90" style={{ backgroundColor: 'rgba(20,51,36,0.8)', borderColor: 'rgba(233,196,106,0.45)', color: PALETTE.earthCream }}> {/* Problem graphs button */}
                            View 60%+ Decline Graphs {/* Button label */}
                        </button> {/* Closes secondary button */}
                        <button onClick={() => onNavigate('sdg')} className="px-5 py-3.5 rounded-xl border font-semibold text-sm transition hover:opacity-90" style={{ backgroundColor: 'rgba(20,51,36,0.8)', borderColor: 'rgba(82,183,136,0.45)', color: PALETTE.canopyLight }}> {/* SDG 15 button */}
                            SDG 15 &amp; Project Goals {/* Button label */}
                        </button> {/* Closes tertiary button */}
                    </div> {/* Closes action buttons */}
                </div> {/* Closes hero block */}

                <div className="mt-14"> {/* Interactive Pop-Out Wildlife Cards section */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6"> {/* Section heading row */}
                        <div> {/* Heading stack */}
                            <span className="text-xs font-mono uppercase tracking-widest" style={{ color: PALETTE.earthSand }}>Interactive Canopy Telemetry</span> {/* Eyebrow */}
                            <h2 className="text-xl sm:text-2xl font-bold" style={{ color: PALETTE.earthCream }}>Click or Hover an Animal to Pop Out Satellite Collar Telemetry</h2> {/* Heading */}
                        </div> {/* Closes heading stack */}
                        <span className="text-xs font-mono px-3 py-1.5 rounded-lg border self-start sm:self-auto" style={{ backgroundColor: PALETTE.jungle800, borderColor: 'rgba(212,163,115,0.35)', color: PALETTE.earthAmber }}>5 ACTIVE GPS COLLARS</span> {/* Tag */}
                    </div> {/* Closes heading row */}

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5"> {/* 5-column responsive pop-out animal grid */}
                        {WILDLIFE_SPECIES.map((animal) => { // Maps over each species to create interactive pop-out cards
                            const isPopped = activeAnimalId === animal.id; // Checks if this card is active
                            return ( // Returns pop-out card JSX
                                <div key={animal.id} onMouseEnter={() => setActiveAnimalId(animal.id)} onClick={() => setActiveAnimalId(animal.id)} className="rounded-2xl p-5 border cursor-pointer transition-all duration-300 flex flex-col justify-between relative overflow-hidden" style={{ backgroundColor: 'rgba(20,51,36,0.88)', borderColor: isPopped ? PALETTE.earthAmber : 'rgba(82,183,136,0.28)', transform: isPopped ? 'translateY(-12px) scale(1.03)' : 'translateY(0) scale(1)', boxShadow: isPopped ? '0 20px 38px rgba(0,0,0,0.6), 0 0 24px rgba(82,183,136,0.3)' : '0 8px 20px rgba(0,0,0,0.35)' }}> {/* Card container */}
                                    <div> {/* Top animal illustration & collar ID */}
                                        <div className="flex items-center justify-between text-[11px] font-mono mb-3"> {/* Collar ID and status row */}
                                            <span style={{ color: PALETTE.earthSand }}>{animal.collarId}</span> {/* Collar ID */}
                                            <span className="px-2 py-0.5 rounded-full text-[10px]" style={{ backgroundColor: 'rgba(82,183,136,0.2)', color: PALETTE.canopyMint }}>{animal.battery}</span> {/* Solar battery badge */}
                                        </div> {/* Closes top row */}
                                        <div className="flex justify-center my-2 transition-transform duration-300" style={{ transform: isPopped ? 'translateY(-8px) scale(1.14)' : 'scale(1)' }}> {/* Pop-out avatar wrapper */}
                                            <AnimalSvg id={animal.id} className="w-20 h-20" /> {/* Custom species SVG */}
                                        </div> {/* Closes avatar wrapper */}
                                        <h3 className="text-lg font-bold text-center mt-2" style={{ color: PALETTE.earthCream }}>{animal.name}</h3> {/* Species common name */}
                                        <p className="text-[11px] italic text-center" style={{ color: PALETTE.canopyLight }}>{animal.scientific}</p> {/* Scientific name */}
                                    </div> {/* Closes top block */}

                                    <div className="mt-4 pt-3 border-t space-y-2 text-xs" style={{ borderColor: 'rgba(82,183,136,0.2)' }}> {/* Bottom telemetry readout */}
                                        <div className="flex justify-between font-mono text-[11px]"> {/* Habitat row */}
                                            <span style={{ color: PALETTE.canopyLight }}>Zone:</span> {/* Label */}
                                            <span className="font-semibold truncate max-w-[125px]" style={{ color: PALETTE.earthCream }}>{animal.habitat}</span> {/* Value */}
                                        </div> {/* Closes habitat row */}
                                        <div className="flex justify-between font-mono text-[11px]"> {/* Coordinates row */}
                                            <span style={{ color: PALETTE.canopyLight }}>GPS:</span> {/* Label */}
                                            <span style={{ color: PALETTE.earthAmber }}>{animal.coords}</span> {/* Value */}
                                        </div> {/* Closes coordinates row */}
                                        <button onClick={(e) => { e.stopPropagation(); onSelectAnimal(animal.id); onNavigate('demonstration'); }} className="w-full mt-2 py-2 rounded-lg font-mono font-bold text-[11px] transition hover:opacity-90" style={{ backgroundColor: PALETTE.canopyMint, color: PALETTE.jungle950 }}> {/* Track on Map CTA */}
                                            Track on Geofence Map &rarr; {/* Button text */}
                                        </button> {/* Closes Track button */}
                                    </div> {/* Closes bottom telemetry */}
                                </div> // Closes pop-out card
                            ); // Ends map return
                        })} {/* Closes WILDLIFE_SPECIES map */}
                    </div> {/* Closes 5-column grid */}
                </div> {/* Closes Pop-Out Wildlife section */}

                <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"> {/* 4 Hardware Tools overview cards */}
                    {HARDWARE_TOOLS.map((tool) => ( // Maps over the 4 FAUNALINK tools
                        <div key={tool.name} className="p-4 rounded-xl border backdrop-blur-md" style={{ backgroundColor: 'rgba(20,51,36,0.78)', borderColor: 'rgba(82,183,136,0.25)', borderLeftWidth: '4px', borderLeftColor: tool.borderColor }}> {/* Tool card */}
                            <div className="text-[11px] font-mono font-bold" style={{ color: tool.borderColor }}>{tool.tag}</div> {/* Category eyebrow */}
                            <div className="font-bold text-sm mt-0.5" style={{ color: PALETTE.earthCream }}>{tool.name}</div> {/* Tool title */}
                            <p className="text-xs mt-1 leading-relaxed" style={{ color: PALETTE.canopyLight }}>{tool.detail}</p> {/* PPT description */}
                        </div> // Closes tool card
                    ))} {/* Closes HARDWARE_TOOLS map */}
                </div> {/* Closes 4 Hardware Tools grid */}
            </div> {/* Closes foreground container */}
        </section> // Closes HomePage section
    ); // Ends HomePage JSX return
} // Closes HomePage component

function InnovatorsPage({ onNavigate }) { // PAGE 2: Innovators page (Picture, Role, Name, Age + Add/Edit modal)
    const [innovators, setInnovators] = useState(() => { // Initializes team list from localStorage or defaults
        try { // Safely attempts localStorage read
            const saved = localStorage.getItem('faunalink_innovators_v1'); // Reads saved JSON string
            return saved ? JSON.parse(saved) : DEFAULT_INNOVATORS; // Parses JSON or falls back to defaults
        } catch { // Handles storage access errors gracefully
            return DEFAULT_INNOVATORS; // Returns default team list
        } // Closes try/catch
    }); // Closes useState initializer
    const [modalOpen, setModalOpen] = useState(false); // Controls Add/Customize modal visibility
    const [editingId, setEditingId] = useState(null); // Tracks whether editing an existing card or adding a new one
    const [form, setForm] = useState({ name: '', age: 16, role: '', bio: '', photo: '' }); // Form state for innovator fields

    useEffect(() => { // Persists innovators array to localStorage whenever updated
        try { // Safely writes to localStorage
            localStorage.setItem('faunalink_innovators_v1', JSON.stringify(innovators)); // Saves serialized innovators list
        } catch { // Ignores quota errors if image data URL is large
        } // Closes try/catch
    }, [innovators]); // Runs whenever innovators state changes

    const openAddModal = () => { // Opens modal cleared for adding a new innovator
        setEditingId(null); // Clears editing ID
        setForm({ name: '', age: 16, role: '', bio: '', photo: '' }); // Resets form inputs
        setModalOpen(true); // Opens modal
    }; // Closes openAddModal

    const openEditModal = (member) => { // Opens modal pre-filled with an existing innovator's details
        setEditingId(member.id); // Sets target member ID
        setForm({ name: member.name, age: member.age, role: member.role, bio: member.bio, photo: member.photo || '' }); // Populates form fields
        setModalOpen(true); // Opens modal
    }; // Closes openEditModal

    const handlePhotoUpload = (e) => { // Reads a local image file via FileReader and stores its Data URL
        const file = e.target.files?.[0]; // Gets selected file
        if (!file) return; // Exits if no file chosen
        const reader = new FileReader(); // Creates FileReader instance
        reader.onload = () => setForm((prev) => ({ ...prev, photo: String(reader.result || '') })); // Stores base64 image in form state
        reader.readAsDataURL(file); // Starts reading file as Data URL
    }; // Closes handlePhotoUpload

    const handleSave = (e) => { // Saves new or edited innovator profile
        e.preventDefault(); // Prevents default browser form submission
        if (!form.name.trim() || !form.role.trim()) return; // Requires non-empty name and role
        if (editingId) { // Checks if updating an existing innovator
            setInnovators((prev) => prev.map((m) => (m.id === editingId ? { ...m, ...form, age: Number(form.age) || 16 } : m))); // Updates matching record
        } else { // Otherwise adds a new innovator card
            setInnovators((prev) => [...prev, { id: `inv-${Date.now()}`, ...form, age: Number(form.age) || 16 }]); // Appends new record
        } // Closes edit/add branch
        setModalOpen(false); // Closes modal dialog
    }; // Closes handleSave

    return ( // Renders Innovators page JSX
        <section className="py-12 lg:py-16 min-h-[calc(100vh-4rem)]" style={{ backgroundColor: PALETTE.jungle950 }}> {/* Section container */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"> {/* Centered content wrapper */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12"> {/* Page header row */}
                    <div> {/* Title stack */}
                        <div className="text-xs font-mono uppercase tracking-widest mb-2" style={{ color: PALETTE.earthSand }}>FAUNALINK Engineering &amp; Conservation Team</div> {/* Eyebrow */}
                        <h1 className="text-3xl sm:text-4xl font-bold" style={{ color: PALETTE.earthCream }}>Meet the Innovators</h1> {/* Heading */}
                        <p className="mt-2 max-w-2xl" style={{ color: PALETTE.canopyLight }}>The young innovators building FAUNALINK — customize each card with your team's real photo, role, name, and age.</p> {/* Subtitle */}
                    </div> {/* Closes title stack */}
                    <button onClick={openAddModal} className="px-5 py-3 rounded-xl font-bold text-sm transition shadow-lg self-start md:self-auto" style={{ backgroundColor: PALETTE.canopyMint, color: PALETTE.jungle950 }}> {/* Add Innovator CTA */}
                        + Add / Customize Innovator {/* Button text */}
                    </button> {/* Closes Add button */}
                </div> {/* Closes header row */}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"> {/* 4-column Innovators card grid */}
                    {innovators.map((member) => ( // Maps over innovators array
                        <div key={member.id} className="rounded-2xl p-6 border flex flex-col justify-between transition hover:-translate-y-1" style={{ backgroundColor: PALETTE.jungle800, borderColor: 'rgba(82,183,136,0.3)' }}> {/* Member profile card */}
                            <div> {/* Top picture, age badge, name, role, bio */}
                                <div className="relative w-28 h-28 mx-auto mb-4"> {/* Square avatar frame */}
                                    {member.photo ? ( // Renders uploaded/linked photo if available
                                        <img src={member.photo} alt={member.name} className="w-28 h-28 rounded-2xl object-cover border-2" style={{ borderColor: PALETTE.canopyMint }} /> // Member photo
                                    ) : ( // Otherwise renders botanical monogram portrait
                                        <div className="w-28 h-28 rounded-2xl flex items-center justify-center text-3xl font-extrabold border-2" style={{ backgroundColor: PALETTE.jungle900, borderColor: PALETTE.earthSand, color: PALETTE.earthAmber }}> {/* Monogram avatar */}
                                            {member.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()} {/* Initials */}
                                        </div> // Closes monogram avatar
                                    )} {/* Ends photo conditional */}
                                    <span className="absolute -bottom-2 -right-2 px-2.5 py-0.5 rounded-full text-xs font-mono font-bold shadow" style={{ backgroundColor: PALETTE.earthAmber, color: PALETTE.jungle950 }}> {/* Age badge pill */}
                                        Age {member.age} {/* Age label */}
                                    </span> {/* Closes age badge */}
                                </div> {/* Closes avatar frame */}

                                <div className="text-center"> {/* Name & role block */}
                                    <span className="inline-block px-2.5 py-0.5 rounded-md text-[11px] font-mono font-semibold mb-1.5" style={{ backgroundColor: 'rgba(82,183,136,0.18)', color: PALETTE.canopyMint }}> {/* Role badge */}
                                        {member.role} {/* Member role */}
                                    </span> {/* Closes role badge */}
                                    <h3 className="text-xl font-bold" style={{ color: PALETTE.earthCream }}>{member.name}</h3> {/* Member name */}
                                    <p className="text-xs mt-2 leading-relaxed" style={{ color: PALETTE.canopyLight }}>{member.bio}</p> {/* Member bio */}
                                </div> {/* Closes name & role block */}
                            </div> {/* Closes top block */}

                            <div className="mt-5 pt-3 border-t flex items-center justify-between text-xs font-mono" style={{ borderColor: 'rgba(82,183,136,0.2)' }}> {/* Card footer actions */}
                                <button onClick={() => openEditModal(member)} className="hover:underline" style={{ color: PALETTE.earthAmber }}>Edit Profile</button> {/* Edit button */}
                                {innovators.length > 1 && ( // Shows remove button when more than 1 member exists
                                    <button onClick={() => setInnovators((prev) => prev.filter((m) => m.id !== member.id))} className="text-rose-400 hover:underline">Remove</button> // Remove button
                                )} {/* Ends remove conditional */}
                            </div> {/* Closes footer actions */}
                        </div> // Closes member card
                    ))} {/* Closes innovators map */}
                </div> {/* Closes Innovators grid */}

                <div className="mt-14 pt-8 border-t flex items-center justify-between" style={{ borderColor: 'rgba(82,183,136,0.2)' }}> {/* Bottom navigation */}
                    <button onClick={() => onNavigate('home')} className="px-4 py-2.5 rounded-xl border text-sm font-medium" style={{ backgroundColor: PALETTE.jungle800, borderColor: 'rgba(82,183,136,0.3)', color: PALETTE.canopyLight }}>&larr; Home Canopy</button> {/* Back button */}
                    <button onClick={() => onNavigate('problem')} className="px-5 py-2.5 rounded-xl font-bold text-sm" style={{ backgroundColor: PALETTE.canopyMint, color: PALETTE.jungle950 }}>Next: The Problem &rarr;</button> {/* Next button */}
                </div> {/* Closes bottom navigation */}
            </div> {/* Closes content wrapper */}

            {modalOpen && ( // Conditionally renders Add / Edit Innovator modal dialog
                <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"> {/* Modal backdrop */}
                    <form onSubmit={handleSave} className="w-full max-w-md rounded-2xl p-6 border space-y-4" style={{ backgroundColor: PALETTE.jungle800, borderColor: PALETTE.canopyMint }}> {/* Modal card form */}
                        <div className="flex items-center justify-between"> {/* Modal header */}
                            <h2 className="text-lg font-bold" style={{ color: PALETTE.earthCream }}>{editingId ? 'Edit Innovator Profile' : 'Add Team Innovator'}</h2> {/* Modal title */}
                            <button type="button" onClick={() => setModalOpen(false)} className="text-sm font-mono" style={{ color: PALETTE.earthSand }}>&#10005;</button> {/* Close button */}
                        </div> {/* Closes modal header */}
                        <div> {/* Name input */}
                            <label className="block text-xs font-mono mb-1" style={{ color: PALETTE.canopyLight }}>Full Name *</label> {/* Label */}
                            <input required type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g., Lipi Gurung" className="w-full px-3 py-2 rounded-lg border text-sm" style={{ backgroundColor: PALETTE.jungle950, borderColor: 'rgba(82,183,136,0.35)', color: PALETTE.earthCream }} /> {/* Text field */}
                        </div> {/* Closes name input */}
                        <div className="grid grid-cols-3 gap-3"> {/* Age and Role row */}
                            <div> {/* Age field */}
                                <label className="block text-xs font-mono mb-1" style={{ color: PALETTE.canopyLight }}>Age *</label> {/* Label */}
                                <input required type="number" min="8" max="99" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} className="w-full px-3 py-2 rounded-lg border text-sm" style={{ backgroundColor: PALETTE.jungle950, borderColor: 'rgba(82,183,136,0.35)', color: PALETTE.earthCream }} /> {/* Number input */}
                            </div> {/* Closes age field */}
                            <div className="col-span-2"> {/* Role field */}
                                <label className="block text-xs font-mono mb-1" style={{ color: PALETTE.canopyLight }}>Role *</label> {/* Label */}
                                <input required type="text" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} placeholder="e.g., Satellite Systems Lead" className="w-full px-3 py-2 rounded-lg border text-sm" style={{ backgroundColor: PALETTE.jungle950, borderColor: 'rgba(82,183,136,0.35)', color: PALETTE.earthCream }} /> {/* Text input */}
                            </div> {/* Closes role field */}
                        </div> {/* Closes Age/Role row */}
                        <div> {/* Picture upload / URL input */}
                            <label className="block text-xs font-mono mb-1" style={{ color: PALETTE.canopyLight }}>Picture (Upload File or Paste URL)</label> {/* Label */}
                            <input type="file" accept="image/*" onChange={handlePhotoUpload} className="w-full text-xs mb-2" style={{ color: PALETTE.earthSand }} /> {/* Local file picker */}
                            <input type="url" value={form.photo.startsWith('data:') ? '' : form.photo} onChange={(e) => setForm({ ...form, photo: e.target.value })} placeholder="https://example.com/photo.jpg" className="w-full px-3 py-2 rounded-lg border text-xs" style={{ backgroundColor: PALETTE.jungle950, borderColor: 'rgba(82,183,136,0.35)', color: PALETTE.earthCream }} /> {/* Optional URL field */}
                        </div> {/* Closes picture input */}
                        <div> {/* Bio textarea */}
                            <label className="block text-xs font-mono mb-1" style={{ color: PALETTE.canopyLight }}>Contribution / Bio</label> {/* Label */}
                            <textarea rows="2" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} placeholder="Briefly describe their work on FAUNALINK..." className="w-full px-3 py-2 rounded-lg border text-xs" style={{ backgroundColor: PALETTE.jungle950, borderColor: 'rgba(82,183,136,0.35)', color: PALETTE.earthCream }} /> {/* Textarea */}
                        </div> {/* Closes bio input */}
                        <div className="flex justify-end gap-2 pt-2"> {/* Modal footer buttons */}
                            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-lg text-xs font-mono" style={{ color: PALETTE.canopyLight }}>Cancel</button> {/* Cancel button */}
                            <button type="submit" className="px-5 py-2 rounded-lg font-bold text-xs" style={{ backgroundColor: PALETTE.canopyMint, color: PALETTE.jungle950 }}>Save Innovator</button> {/* Submit button */}
                        </div> {/* Closes footer buttons */}
                    </form> {/* Closes modal form */}
                </div> // Closes modal backdrop
            )} {/* Ends conditional modal */}
        </section> // Closes InnovatorsPage section
    ); // Ends InnovatorsPage JSX return
} // Closes InnovatorsPage component

function ProblemPage({ onNavigate }) { // PAGE 3: Problem & Why We Chose This Project with interactive SVG data graphs
    const [showDecline, setShowDecline] = useState(true); // Toggles Wildlife Population Index curve (>60% decline)
    const [showVhf, setShowVhf] = useState(true); // Toggles Legacy VHF / Camera Trap blind-spot curve
    const [showSat, setShowSat] = useState(true); // Toggles FAUNALINK Satellite Coverage curve

    const years = ['1980', '1990', '2000', '2010', '2020', '2026']; // X-axis timeline labels
    const declineSeries = [92, 76, 62, 48, 38, 34]; // Wildlife index showing >60% decline from baseline
    const vhfSeries = [15, 22, 28, 34, 38, 40]; // Traditional VHF / camera traps plateauing in zero-cellular forests
    const satSeries = [0, 0, 5, 18, 52, 98]; // FAUNALINK real-time satellite reach across remote forests
    const threats = [ // 4 Core Threats from the FAUNALINK presentation
        { label: 'Deforestation & Habitat Loss', pct: 38, color: '#52B788' }, // Threat 1
        { label: 'Poaching & Illegal Trade', pct: 28, color: '#F43F5E' }, // Threat 2
        { label: 'Invasive Species Threats', pct: 19, color: '#E9C46A' }, // Threat 3
        { label: 'Pollution & Ecosystem Stress', pct: 15, color: '#D4A373' }, // Threat 4
    ]; // Closes threats array

    const toPolyline = (values) => values.map((val, i) => `${60 + i * 96},${220 - val * 1.8}`).join(' '); // Converts numeric series into SVG polyline coordinates

    return ( // Renders ProblemPage JSX
        <section className="py-12 lg:py-16 min-h-[calc(100vh-4rem)]" style={{ backgroundColor: PALETTE.jungle950 }}> {/* Section container */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"> {/* Centered content wrapper */}
                <div className="max-w-3xl mb-10"> {/* Header text block */}
                    <div className="text-xs font-mono uppercase tracking-widest mb-2" style={{ color: PALETTE.earthAmber }}>The Problem &amp; Why We Chose This Project</div> {/* Eyebrow */}
                    <h1 className="text-3xl sm:text-4xl font-bold" style={{ color: PALETTE.earthCream }}>Silent Species Collapse &amp; Deep-Forest Monitoring Blind Spots</h1> {/* Heading */}
                    <p className="mt-2 leading-relaxed" style={{ color: PALETTE.canopyLight }}>Fragile species are collapsing unnoticed due to deforestation, pollution, poaching, and invasive threats. Without real-time, proactive monitoring, conservationists remain blind to these declines until it is too late to prevent total ecosystem collapse.</p> {/* Exact PPT problem statement */}
                </div> {/* Closes header block */}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10"> {/* 4 Problem KPI cards */}
                    <div className="rounded-2xl p-5 border" style={{ backgroundColor: PALETTE.jungle800, borderColor: 'rgba(244,63,94,0.45)', borderLeftWidth: '4px', borderLeftColor: '#F43F5E' }}> {/* KPI 1 */}
                        <div className="text-xs font-mono text-rose-300 uppercase">Global Wildlife Decline</div> {/* Label */}
                        <div className="text-3xl font-mono font-bold mt-1" style={{ color: PALETTE.earthCream }}>&gt; 60%</div> {/* Value */}
                        <div className="text-xs mt-1" style={{ color: PALETTE.canopyLight }}>Wildlife populations lost in recent decades due to unchecked threats</div> {/* Description */}
                    </div> {/* Closes KPI 1 */}
                    <div className="rounded-2xl p-5 border" style={{ backgroundColor: PALETTE.jungle800, borderColor: 'rgba(233,196,106,0.45)', borderLeftWidth: '4px', borderLeftColor: PALETTE.earthAmber }}> {/* KPI 2 */}
                        <div className="text-xs font-mono uppercase" style={{ color: PALETTE.earthAmber }}>Traditional Tools Fail</div> {/* Label */}
                        <div className="text-2xl font-mono font-bold mt-1" style={{ color: PALETTE.earthCream }}>No Live Alerts</div> {/* Value */}
                        <div className="text-xs mt-1" style={{ color: PALETTE.canopyLight }}>VHF radio, manual downloads &amp; camera traps miss real-time events</div> {/* Description */}
                    </div> {/* Closes KPI 2 */}
                    <div className="rounded-2xl p-5 border" style={{ backgroundColor: PALETTE.jungle800, borderColor: 'rgba(212,163,115,0.45)', borderLeftWidth: '4px', borderLeftColor: PALETTE.earthSand }}> {/* KPI 3 */}
                        <div className="text-xs font-mono uppercase" style={{ color: PALETTE.earthSand }}>Zero Mobile Network</div> {/* Label */}
                        <div className="text-2xl font-mono font-bold mt-1" style={{ color: PALETTE.earthCream }}>Deep Forests</div> {/* Value */}
                        <div className="text-xs mt-1" style={{ color: PALETTE.canopyLight }}>Cellular trackers fail completely in remote protected reserves</div> {/* Description */}
                    </div> {/* Closes KPI 3 */}
                    <div className="rounded-2xl p-5 border" style={{ backgroundColor: PALETTE.jungle800, borderColor: 'rgba(82,183,136,0.45)', borderLeftWidth: '4px', borderLeftColor: PALETTE.canopyMint }}> {/* KPI 4 */}
                        <div className="text-xs font-mono uppercase" style={{ color: PALETTE.canopyMint }}>FAUNALINK Satellite</div> {/* Label */}
                        <div className="text-2xl font-mono font-bold mt-1" style={{ color: PALETTE.earthCream }}>Immediate Alert</div> {/* Value */}
                        <div className="text-xs mt-1" style={{ color: PALETTE.canopyLight }}>Proactive geofence breach alerts delivered straight to client app</div> {/* Description */}
                    </div> {/* Closes KPI 4 */}
                </div> {/* Closes KPI row */}

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8"> {/* Interactive Data Graphs row */}
                    <div className="lg:col-span-7 rounded-2xl p-6 border" style={{ backgroundColor: PALETTE.jungle800, borderColor: 'rgba(82,183,136,0.3)' }}> {/* Left 7 columns: Interactive SVG Line Graph */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4"> {/* Graph header & toggle buttons */}
                            <div> {/* Title stack */}
                                <h2 className="text-lg font-bold" style={{ color: PALETTE.earthCream }}>Wildlife Population Decline vs. Tracking Coverage (%)</h2> {/* Graph heading */}
                                <p className="text-xs" style={{ color: PALETTE.canopyLight }}>Click series pills to toggle curves</p> {/* Graph subtitle */}
                            </div> {/* Closes title stack */}
                            <div className="flex flex-wrap gap-2"> {/* Interactive curve toggles */}
                                <button onClick={() => setShowDecline(!showDecline)} className="px-2.5 py-1 rounded-lg text-xs font-mono border" style={{ backgroundColor: showDecline ? 'rgba(244,63,94,0.22)' : 'transparent', borderColor: '#F43F5E', color: '#FDA4AF' }}>Wildlife Index</button> {/* Toggle decline */}
                                <button onClick={() => setShowVhf(!showVhf)} className="px-2.5 py-1 rounded-lg text-xs font-mono border" style={{ backgroundColor: showVhf ? 'rgba(233,196,106,0.22)' : 'transparent', borderColor: PALETTE.earthAmber, color: PALETTE.earthAmber }}>Legacy VHF</button> {/* Toggle VHF */}
                                <button onClick={() => setShowSat(!showSat)} className="px-2.5 py-1 rounded-lg text-xs font-mono border" style={{ backgroundColor: showSat ? 'rgba(82,183,136,0.22)' : 'transparent', borderColor: PALETTE.canopyMint, color: PALETTE.canopyMint }}>FAUNALINK</button> {/* Toggle satellite */}
                            </div> {/* Closes toggles */}
                        </div> {/* Closes graph header */}

                        <svg viewBox="0 0 600 260" className="w-full h-auto rounded-xl p-2" style={{ backgroundColor: PALETTE.jungle950 }}> {/* Interactive SVG chart */}
                            {[0, 25, 50, 75, 100].map((tick) => ( // Renders horizontal gridlines and Y-axis percentage labels
                                <g key={tick}> {/* Gridline group */}
                                    <line x1="55" y1={220 - tick * 1.8} x2="560" y2={220 - tick * 1.8} stroke="rgba(82,183,136,0.14)" strokeWidth="1" /> {/* Horizontal gridline */}
                                    <text x="16" y={224 - tick * 1.8} fill="#95D5B2" fontSize="11" fontFamily="monospace">{tick}%</text> {/* Y-axis percentage label */}
                                </g> // Closes gridline group
                            ))} {/* Closes ticks map */}
                            {years.map((yr, idx) => ( // Renders X-axis year labels
                                <text key={yr} x={52 + idx * 96} y="245" fill="#D4A373" fontSize="11" fontFamily="monospace">{yr}</text> // X-axis year text
                            ))} {/* Closes years map */}
                            {showDecline && <polyline fill="none" stroke="#F43F5E" strokeWidth="3.5" strokeLinecap="round" points={toPolyline(declineSeries)} />} {/* Wildlife decline line */}
                            {showVhf && <polyline fill="none" stroke={PALETTE.earthAmber} strokeWidth="3" strokeDasharray="6 5" strokeLinecap="round" points={toPolyline(vhfSeries)} />} {/* Legacy VHF dashed line */}
                            {showSat && <polyline fill="none" stroke={PALETTE.canopyMint} strokeWidth="3.5" strokeLinecap="round" points={toPolyline(satSeries)} />} {/* FAUNALINK satellite line */}
                            {showDecline && declineSeries.map((v, i) => <circle key={`d-${i}`} cx={60 + i * 96} cy={220 - v * 1.8} r="4.5" fill="#F43F5E" />)} {/* Decline data points */}
                            {showSat && satSeries.map((v, i) => <circle key={`s-${i}`} cx={60 + i * 96} cy={220 - v * 1.8} r="4.5" fill={PALETTE.canopyMint} />)} {/* Satellite data points */}
                        </svg> {/* Closes SVG chart */}
                    </div> {/* Closes left graph card */}

                    <div className="lg:col-span-5 rounded-2xl p-6 border flex flex-col justify-between" style={{ backgroundColor: PALETTE.jungle800, borderColor: 'rgba(82,183,136,0.3)' }}> {/* Right 5 columns: 4 Core Threat Drivers breakdown */}
                        <div> {/* Header & horizontal bars */}
                            <h2 className="text-lg font-bold" style={{ color: PALETTE.earthCream }}>4 Core Threats Driving Collapse</h2> {/* Card heading */}
                            <p className="text-xs mb-5" style={{ color: PALETTE.canopyLight }}>Primary pressures requiring real-time satellite monitoring</p> {/* Card subtitle */}
                            <div className="space-y-4"> {/* Horizontal bar chart stack */}
                                {threats.map((item) => ( // Maps over each threat driver
                                    <div key={item.label}> {/* Threat bar item */}
                                        <div className="flex justify-between text-xs font-mono mb-1"> {/* Label & percentage row */}
                                            <span style={{ color: PALETTE.earthCream }}>{item.label}</span> {/* Threat name */}
                                            <span style={{ color: item.color }}>{item.pct}%</span> {/* Threat share */}
                                        </div> {/* Closes label row */}
                                        <div className="w-full h-2.5 rounded-full overflow-hidden" style={{ backgroundColor: PALETTE.jungle950 }}> {/* Bar track */}
                                            <div className="h-full rounded-full" style={{ width: `${item.pct * 2.2}%`, backgroundColor: item.color }} /> {/* Colored bar fill */}
                                        </div> {/* Closes bar track */}
                                    </div> // Closes threat item
                                ))} {/* Closes threats map */}
                            </div> {/* Closes horizontal bar stack */}
                        </div> {/* Closes top block */}
                        <div className="mt-6 p-3.5 rounded-xl border text-xs leading-relaxed" style={{ backgroundColor: PALETTE.jungle950, borderColor: 'rgba(212,163,115,0.35)', color: PALETTE.canopyLight }}> {/* Why We Chose This Project box */}
                            <strong className="font-mono" style={{ color: PALETTE.earthAmber }}>WHY WE CHOSE THIS PROJECT:</strong> Over 60% of global wildlife populations have declined in recent decades. Traditional VHF radio, manual downloads, and camera traps lack real-time alerts and fail in deep forest areas without mobile networks.
                        </div> {/* Closes callout box */}
                    </div> {/* Closes right card */}
                </div> {/* Closes graphs row */}

                <div className="mt-14 pt-8 border-t flex items-center justify-between" style={{ borderColor: 'rgba(82,183,136,0.2)' }}> {/* Bottom navigation */}
                    <button onClick={() => onNavigate('innovators')} className="px-4 py-2.5 rounded-xl border text-sm font-medium" style={{ backgroundColor: PALETTE.jungle800, borderColor: 'rgba(82,183,136,0.3)', color: PALETTE.canopyLight }}>&larr; Innovators</button> {/* Back button */}
                    <button onClick={() => onNavigate('sdg')} className="px-5 py-2.5 rounded-xl font-bold text-sm" style={{ backgroundColor: PALETTE.canopyMint, color: PALETTE.jungle950 }}>Next: SDG No. 15 &rarr;</button> {/* Next button */}
                </div> {/* Closes bottom navigation */}
            </div> {/* Closes content wrapper */}
        </section> // Closes ProblemPage section
    ); // Ends ProblemPage JSX return
} // Closes ProblemPage component

function SdgPage({ onNavigate }) { // PAGE 4: UN SDG No. 15 Life on Land, Theme: Restore Earth & 5 Project Goals
    return ( // Renders SdgPage JSX
        <section className="py-12 lg:py-16 min-h-[calc(100vh-4rem)]" style={{ backgroundColor: PALETTE.jungle950 }}> {/* Section container */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"> {/* Centered content wrapper */}
                <div className="rounded-3xl p-6 sm:p-10 text-white shadow-2xl mb-12 border" style={{ background: `linear-gradient(125deg, ${PALETTE.sdg15Dark}, ${PALETTE.canopyEmerald}, ${PALETTE.sdg15Green})`, borderColor: 'rgba(149,213,178,0.45)' }}> {/* UN SDG 15 Banner */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"> {/* Banner grid */}
                        <div className="lg:col-span-3 flex justify-center lg:justify-start"> {/* Official UN SDG 15 Tile */}
                            <div className="w-44 h-44 rounded-2xl border-4 border-white p-4 flex flex-col justify-between shadow-xl" style={{ backgroundColor: PALETTE.sdg15Green }}> {/* SDG 15 tile box */}
                                <div className="flex items-start justify-between"> {/* Goal number & label */}
                                    <span className="text-4xl font-extrabold leading-none">15</span> {/* Goal 15 numeral */}
                                    <span className="text-[11px] font-bold uppercase tracking-wider text-right leading-tight">LIFE<br />ON LAND</span> {/* Goal label */}
                                </div> {/* Closes top row */}
                                <svg className="w-24 h-24 mx-auto text-white" viewBox="0 0 100 100" fill="currentColor"> {/* UN SDG 15 Tree & Birds vector */}
                                    <path d="M22 25 Q27 20 32 25 Q27 23 22 25 Z" /> {/* Left bird */}
                                    <path d="M70 20 Q76 14 82 20 Q76 18 70 20 Z" /> {/* Right bird */}
                                    <circle cx="50" cy="40" r="18" /> {/* Central canopy */}
                                    <circle cx="37" cy="46" r="12" /> {/* Left canopy lobe */}
                                    <circle cx="63" cy="46" r="12" /> {/* Right canopy lobe */}
                                    <rect x="47" y="54" width="6" height="22" /> {/* Tree trunk */}
                                    <rect x="18" y="78" width="64" height="4" rx="2" /> {/* Upper ground bar */}
                                    <rect x="24" y="85" width="52" height="4" rx="2" /> {/* Lower ground bar */}
                                </svg> {/* Closes SVG */}
                            </div> {/* Closes SDG 15 tile */}
                        </div> {/* Closes tile column */}
                        <div className="lg:col-span-9 space-y-4"> {/* Banner mission text */}
                            <div className="inline-flex items-center px-3.5 py-1 rounded-full border text-xs font-mono uppercase tracking-wider" style={{ backgroundColor: 'rgba(11,31,22,0.45)', borderColor: 'rgba(255,255,255,0.35)', color: PALETTE.earthAmber }}> {/* Theme pill */}
                                THEME: RESTORE EARTH // UN SDG NO. 15 {/* Pill text */}
                            </div> {/* Closes pill */}
                            <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight">Protect, restore and promote sustainable use of terrestrial ecosystems, sustainably manage forests, and halt biodiversity loss.</h1> {/* Official UN SDG 15 statement */}
                            <p className="text-white/90 text-sm sm:text-base max-w-3xl">Under the <strong style={{ color: PALETTE.earthAmber }}>RESTORE EARTH</strong> theme, FAUNALINK equips conservationists with live satellite geofencing to protect vulnerable wildlife and forests before irreversible collapse occurs.</p> {/* FAUNALINK alignment */}
                        </div> {/* Closes text column */}
                    </div> {/* Closes banner grid */}
                </div> {/* Closes UN SDG 15 Banner */}

                <div className="mb-12"> {/* 5 Project Goals section */}
                    <div className="text-xs font-mono uppercase tracking-widest mb-1" style={{ color: PALETTE.earthSand }}>Mission Objectives</div> {/* Eyebrow */}
                    <h2 className="text-2xl font-bold mb-6" style={{ color: PALETTE.earthCream }}>FAUNALINK's 5 Core Project Goals</h2> {/* Heading */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"> {/* 5-column responsive grid */}
                        {PROJECT_GOALS.map((goal) => ( // Maps over the 5 presentation goals
                            <div key={goal.num} className="rounded-2xl p-5 border" style={{ backgroundColor: PALETTE.jungle800, borderColor: 'rgba(82,183,136,0.3)', borderTopWidth: '4px', borderTopColor: goal.color }}> {/* Goal card */}
                                <div className="text-xs font-mono font-bold mb-2" style={{ color: goal.color }}>GOAL {goal.num}</div> {/* Goal number */}
                                <h3 className="font-bold text-base" style={{ color: PALETTE.earthCream }}>{goal.title}</h3> {/* Goal title */}
                                <p className="text-xs mt-2 leading-relaxed" style={{ color: PALETTE.canopyLight }}>{goal.desc}</p> {/* Goal description */}
                            </div> // Closes goal card
                        ))} {/* Closes PROJECT_GOALS map */}
                    </div> {/* Closes 5-column grid */}
                </div> {/* Closes Project Goals section */}

                <div className="mt-14 pt-8 border-t flex items-center justify-between" style={{ borderColor: 'rgba(82,183,136,0.2)' }}> {/* Bottom navigation */}
                    <button onClick={() => onNavigate('problem')} className="px-4 py-2.5 rounded-xl border text-sm font-medium" style={{ backgroundColor: PALETTE.jungle800, borderColor: 'rgba(82,183,136,0.3)', color: PALETTE.canopyLight }}>&larr; The Problem</button> {/* Back button */}
                    <button onClick={() => onNavigate('demonstration')} className="px-5 py-2.5 rounded-xl font-bold text-sm" style={{ backgroundColor: PALETTE.canopyMint, color: PALETTE.jungle950 }}>Next: Project Demonstration &rarr;</button> {/* Next button */}
                </div> {/* Closes bottom navigation */}
            </div> {/* Closes content wrapper */}
        </section> // Closes SdgPage section
    ); // Ends SdgPage JSX return
} // Closes SdgPage component

function DemonstrationPage({ onNavigate, selectedAnimalId, onSelectAnimal }) { // PAGE 5: Interactive Geofence Map, 4-Step Workflow, DHT11/Solar Telemetry & 3 ESP32 MAC Placeholders
    const [breachActive, setBreachActive] = useState(false); // Tracks whether a geofence breach alert is currently simulated
    const [workflowStep, setWorkflowStep] = useState(0); // Highlights active step (1 to 4) during workflow animation
    const [macSlots, setMacSlots] = useState(() => { // Stores 3 editable ESP32 Wi-Fi MAC address placeholders in localStorage
        try { // Safely reads saved MAC placeholders
            const saved = localStorage.getItem('faunalink_esp32_macs_v1'); // Reads serialized MAC object
            return saved ? JSON.parse(saved) : { collar: '24:6F:28:A1:B2:C3', satellite: '30:AE:A4:D4:E5:F6', ground: '7C:9E:BD:10:20:30' }; // Default demo MAC placeholders
        } catch { // Fallback on storage error
            return { collar: '24:6F:28:A1:B2:C3', satellite: '30:AE:A4:D4:E5:F6', ground: '7C:9E:BD:10:20:30' }; // Returns default placeholders
        } // Closes try/catch
    }); // Closes useState
    const [macSavedNotice, setMacSavedNotice] = useState(''); // Displays confirmation toast when MAC addresses are saved

    const activeAnimal = WILDLIFE_SPECIES.find((a) => a.id === selectedAnimalId) || WILDLIFE_SPECIES[2]; // Gets selected animal or defaults to Bengal Tiger

    const triggerBreachSimulation = () => { // Runs the 4-step FAUNALINK satellite alert workflow animation
        setBreachActive(true); // Activates geofence breach state on map
        setWorkflowStep(1); // Step 1: GPS tracks animal crossing geofence
        setTimeout(() => setWorkflowStep(2), 900); // Step 2: Satellite receives signal & relays to ground station
        setTimeout(() => setWorkflowStep(3), 1800); // Step 3: Ground station receives info & sends to client app
        setTimeout(() => setWorkflowStep(4), 2700); // Step 4: Client receives immediate alert on application
    }; // Closes triggerBreachSimulation

    const resetSimulation = () => { // Resets map and workflow steps back to normal monitoring
        setBreachActive(false); // Clears breach alert
        setWorkflowStep(0); // Resets workflow step highlight
    }; // Closes resetSimulation

    const formatMacInput = (raw) => { // Auto-formats user input into standard XX:XX:XX:XX:XX:XX hex MAC notation
        const clean = raw.replace(/[^0-9a-fA-F]/g, '').toUpperCase().slice(0, 12); // Keeps up to 12 hex characters
        return clean.match(/.{1,2}/g)?.join(':') || ''; // Inserts colons every 2 hex digits
    }; // Closes formatMacInput

    const saveMacSlots = () => { // Persists the 3 ESP32 MAC placeholders to localStorage
        try { // Safely writes MAC addresses
            localStorage.setItem('faunalink_esp32_macs_v1', JSON.stringify(macSlots)); // Stores JSON
            setMacSavedNotice('Saved 3 ESP32 Wi-Fi MAC Placeholders for Demo Reference'); // Sets confirmation message
            setTimeout(() => setMacSavedNotice(''), 3000); // Clears message after 3 seconds
        } catch { // Ignores storage errors
        } // Closes try/catch
    }; // Closes saveMacSlots

    const mapPins = [ // Coordinates on the 640x380 SVG reserve map for each of the 5 wildlife collars
        { id: 'leopard', x: 470, y: 85, zone: 'Sagarmatha Alpine Zone' }, // Snow Leopard pin
        { id: 'panda', x: 375, y: 120, zone: 'Langtang Cloud Forest' }, // Red Panda pin
        { id: 'tiger', x: breachActive ? 345 : 295, y: breachActive ? 295 : 245, zone: 'Chitwan Core Buffer' }, // Bengal Tiger pin (steps outside geofence circle during breach simulation)
        { id: 'elephant', x: 135, y: 175, zone: 'Bardia–Khata Corridor' }, // Asian Elephant pin
        { id: 'hornbill', x: 440, y: 265, zone: 'Terai Canopy Reserve' }, // Great Hornbill pin
    ]; // Closes mapPins array

    const workflowSteps = [ // Exact 4-step workflow from the FAUNALINK presentation
        { step: 1, title: 'GPS Geofence Check', desc: 'ESP32 + GPS module tracks if the animal crosses the protected geofence boundary.' }, // Step 1
        { step: 2, title: 'Satellite Signal Relay', desc: 'Satellite module receives the alert signal and transmits it toward the ground station.' }, // Step 2
        { step: 3, title: 'Ground Station Bridge', desc: 'Ground station ESP32 receives the packet and forwards it to the client application.' }, // Step 3
        { step: 4, title: 'Immediate Client Alert', desc: 'Rangers & conservationists receive the location alert immediately on the app.' }, // Step 4
    ]; // Closes workflowSteps array

    return ( // Renders DemonstrationPage JSX
        <section className="py-10 lg:py-14 min-h-[calc(100vh-4rem)]" style={{ backgroundColor: PALETTE.jungle950 }}> {/* Section container */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10"> {/* Centered content stack */}
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4"> {/* Top header & breach simulation controls */}
                    <div> {/* Title stack */}
                        <div className="text-xs font-mono uppercase tracking-widest mb-1.5" style={{ color: PALETTE.earthAmber }}>Interactive Geofence &amp; Satellite Relay Demo</div> {/* Eyebrow */}
                        <h1 className="text-3xl sm:text-4xl font-bold" style={{ color: PALETTE.earthCream }}>Project Demonstration: Live Geofence Map</h1> {/* Heading */}
                        <p className="text-sm sm:text-base mt-1 max-w-2xl" style={{ color: PALETTE.canopyLight }}>Click any collared animal on the map to inspect its GPS telemetry, or trigger a simulated geofence breach to test the 4-step FAUNALINK satellite workflow.</p> {/* Subtitle */}
                    </div> {/* Closes title stack */}
                    <div className="flex flex-wrap items-center gap-2.5"> {/* Control buttons */}
                        <span className="px-3 py-1.5 rounded-xl border font-mono text-[11px]" style={{ backgroundColor: 'rgba(212,163,115,0.14)', borderColor: 'rgba(212,163,115,0.45)', color: PALETTE.earthSand }}>DEMO SIMULATION MODE</span> {/* Mode badge */}
                        {!breachActive ? ( // Renders Simulate Breach button when nominal
                            <button onClick={triggerBreachSimulation} className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs font-mono transition shadow-lg"> {/* Simulate breach CTA */}
                                &#9888; Simulate Geofence Breach {/* Button text */}
                            </button> // Closes button
                        ) : ( // Renders Reset button when breach is active
                            <button onClick={resetSimulation} className="px-4 py-2.5 rounded-xl font-bold text-xs font-mono transition" style={{ backgroundColor: PALETTE.canopyMint, color: PALETTE.jungle950 }}> {/* Reset CTA */}
                                &#8634; Restore Geofence Perimeter {/* Button text */}
                            </button> // Closes button
                        )} {/* Ends conditional button */}
                    </div> {/* Closes controls */}
                </div> {/* Closes header row */}

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"> {/* Map & Telemetry Inspector 12-column row */}
                    <div className="lg:col-span-8 rounded-2xl p-4 border flex flex-col justify-between" style={{ backgroundColor: PALETTE.jungle800, borderColor: 'rgba(82,183,136,0.35)' }}> {/* Left 8 columns: Interactive SVG Geospatial Map */}
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono mb-3" style={{ color: PALETTE.canopyLight }}> {/* Map top status bar */}
                            <span>SECTOR: PROTECTED FOREST RESERVES (ZERO CELLULAR ZONE)</span> {/* Sector label */}
                            <span style={{ color: PALETTE.earthAmber }}>DHT11 SAT ENV: 21.4°C // 47% RH // SOLAR: 98%</span> {/* Self-monitoring telemetry */}
                        </div> {/* Closes top status bar */}

                        <div className="relative w-full rounded-xl overflow-hidden border" style={{ backgroundColor: '#07150E', borderColor: 'rgba(82,183,136,0.3)' }}> {/* Map viewport frame */}
                            <svg viewBox="0 0 640 380" className="w-full h-auto block"> {/* Interactive SVG conservation map */}
                                <defs> {/* SVG gradients & patterns */}
                                    <pattern id="mapGrid" width="40" height="40" patternUnits="userSpaceOnUse"> {/* Lat/Long grid pattern */}
                                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(82,183,136,0.12)" strokeWidth="1" /> {/* Grid cell lines */}
                                    </pattern> {/* Closes pattern */}
                                </defs> {/* Closes defs */}
                                <rect width="640" height="380" fill="url(#mapGrid)" /> {/* Grid background */}
                                <path d="M40,95 Q180,35 330,75 T600,90 L615,320 Q420,355 240,325 T35,280 Z" fill="rgba(45,106,79,0.22)" stroke="rgba(82,183,136,0.35)" strokeWidth="1.5" /> {/* Forest reserve canopy polygon */}
                                <path d="M75,210 Q230,175 370,225 T585,205" fill="none" stroke="rgba(149,213,178,0.28)" strokeWidth="6" strokeLinecap="round" /> {/* River valley contour */}

                                {mapPins.map((pin) => { // Renders geofence circles and clickable animal markers
                                    const species = WILDLIFE_SPECIES.find((s) => s.id === pin.id); // Finds matching species record
                                    const isSelected = selectedAnimalId === pin.id; // Checks if currently selected
                                    const isBreaching = pin.id === 'tiger' && breachActive; // Checks if Bengal Tiger is breaching geofence
                                    return ( // Returns geofence + pin group
                                        <g key={pin.id} onClick={() => onSelectAnimal(pin.id)} className="cursor-pointer"> {/* Clickable map pin group */}
                                            <circle cx={pin.id === 'tiger' ? 295 : pin.x} cy={pin.id === 'tiger' ? 245 : pin.y} r="44" fill={isBreaching ? 'rgba(244,63,94,0.16)' : 'rgba(82,183,136,0.12)'} stroke={isBreaching ? '#F43F5E' : PALETTE.canopyMint} strokeWidth={isSelected ? '2.5' : '1.5'} strokeDasharray="5 4" /> {/* Geofence perimeter circle */}
                                            {isBreaching && ( // Draws satellite relay beam during simulated geofence breach
                                                <line x1={pin.x} y1={pin.y} x2="545" y2="42" stroke="#F43F5E" strokeWidth="2.5" strokeDasharray="6 4" /> // Alert uplink beam to orbital satellite
                                            )} {/* Ends conditional breach beam */}
                                            <circle cx={pin.x} cy={pin.y} r={isSelected ? '11' : '8'} fill={isBreaching ? '#F43F5E' : PALETTE.earthAmber} stroke={PALETTE.jungle950} strokeWidth="2.5" /> {/* Animal GPS marker dot */}
                                            <text x={pin.x} y={pin.y - 14} textAnchor="middle" fill={PALETTE.earthCream} fontSize="11" fontWeight="bold" fontFamily="sans-serif">{species?.name}</text> {/* Species name label */}
                                        </g> // Closes map pin group
                                    ); // Ends map return
                                })} {/* Closes mapPins map */}

                                <g transform="translate(545, 42)"> {/* Orbital FAUNALINK Satellite icon in top-right sky */}
                                    <circle cx="0" cy="0" r="18" fill="rgba(233,196,106,0.18)" stroke={PALETTE.earthAmber} strokeWidth="1.5" /> {/* Orbital halo */}
                                    <rect x="-14" y="-3" width="28" height="6" rx="2" fill={PALETTE.canopyMint} /> {/* Solar array wings */}
                                    <circle cx="0" cy="0" r="5" fill={PALETTE.earthAmber} /> {/* Satellite bus core */}
                                    <text x="0" y="29" textAnchor="middle" fill={PALETTE.earthAmber} fontSize="10" fontFamily="monospace">FAUNALINK SAT-1</text> {/* Satellite label */}
                                </g> {/* Closes satellite group */}
                            </svg> {/* Closes SVG map */}
                        </div> {/* Closes map frame */}
                    </div> {/* Closes left 8 columns */}

                    <div className="lg:col-span-4 rounded-2xl p-6 border flex flex-col justify-between" style={{ backgroundColor: PALETTE.jungle800, borderColor: breachActive ? '#F43F5E' : 'rgba(82,183,136,0.35)' }}> {/* Right 4 columns: Selected Animal & Client App Alert Feed */}
                        <div> {/* Top selected collar details */}
                            <div className="flex items-center justify-between mb-4"> {/* Header row */}
                                <span className="text-xs font-mono uppercase" style={{ color: PALETTE.earthSand }}>Selected Collar Telemetry</span> {/* Eyebrow */}
                                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold" style={{ backgroundColor: breachActive && activeAnimal.id === 'tiger' ? 'rgba(244,63,94,0.25)' : 'rgba(82,183,136,0.2)', color: breachActive && activeAnimal.id === 'tiger' ? '#FDA4AF' : PALETTE.canopyMint }}> {/* Status pill */}
                                    {breachActive && activeAnimal.id === 'tiger' ? 'GEOFENCE BREACH!' : activeAnimal.status} {/* Dynamic status text */}
                                </span> {/* Closes status pill */}
                            </div> {/* Closes header row */}

                            <div className="flex items-center space-x-4 p-3.5 rounded-xl border mb-4" style={{ backgroundColor: PALETTE.jungle950, borderColor: 'rgba(82,183,136,0.25)' }}> {/* Animal summary card */}
                                <AnimalSvg id={activeAnimal.id} className="w-16 h-16 shrink-0" /> {/* Selected species SVG */}
                                <div> {/* Name & collar metadata */}
                                    <h3 className="text-lg font-bold" style={{ color: PALETTE.earthCream }}>{activeAnimal.name}</h3> {/* Species name */}
                                    <p className="text-xs italic" style={{ color: PALETTE.canopyLight }}>{activeAnimal.scientific}</p> {/* Scientific name */}
                                    <p className="text-xs font-mono mt-1" style={{ color: PALETTE.earthAmber }}>{activeAnimal.collarId} // {activeAnimal.battery}</p> {/* Collar ID & solar power */}
                                </div> {/* Closes metadata */}
                            </div> {/* Closes animal summary card */}

                            <div className="space-y-2.5 text-xs font-mono"> {/* Live GPS & Satellite telemetry rows */}
                                <div className="flex justify-between p-2.5 rounded-lg" style={{ backgroundColor: PALETTE.jungle950 }}> {/* Reserve row */}
                                    <span style={{ color: PALETTE.canopyLight }}>Protected Zone:</span> {/* Label */}
                                    <span style={{ color: PALETTE.earthCream }}>{activeAnimal.habitat}</span> {/* Value */}
                                </div> {/* Closes reserve row */}
                                <div className="flex justify-between p-2.5 rounded-lg" style={{ backgroundColor: PALETTE.jungle950 }}> {/* Coordinates row */}
                                    <span style={{ color: PALETTE.canopyLight }}>GPS Coordinates:</span> {/* Label */}
                                    <span style={{ color: PALETTE.earthAmber }}>{breachActive && activeAnimal.id === 'tiger' ? '27.4980° N, 84.4120° E (OUTSIDE)' : activeAnimal.coords}</span> {/* Coordinates */}
                                </div> {/* Closes coordinates row */}
                                <div className="flex justify-between p-2.5 rounded-lg" style={{ backgroundColor: PALETTE.jungle950 }}> {/* Satellite DHT11 row */}
                                    <span style={{ color: PALETTE.canopyLight }}>Satellite DHT11:</span> {/* Label */}
                                    <span style={{ color: PALETTE.canopyMint }}>21.4°C / 47% Humidity</span> {/* Self-monitoring readout */}
                                </div> {/* Closes DHT11 row */}
                            </div> {/* Closes telemetry rows */}
                        </div> {/* Closes top block */}

                        <div className="mt-5 p-3.5 rounded-xl border text-xs" style={{ backgroundColor: breachActive ? 'rgba(244,63,94,0.16)' : PALETTE.jungle950, borderColor: breachActive ? '#F43F5E' : 'rgba(82,183,136,0.25)', color: PALETTE.earthCream }}> {/* Client App Notification preview */}
                            <div className="font-mono font-bold mb-1" style={{ color: breachActive ? '#FDA4AF' : PALETTE.canopyMint }}> {/* Alert header */}
                                {breachActive ? 'ALERT SENT TO CLIENT APPLICATION!' : 'CLIENT APP STATUS: MONITORING'} {/* Header text */}
                            </div> {/* Closes alert header */}
                            <p style={{ color: PALETTE.canopyLight }}> {/* Alert body */}
                                {breachActive ? 'Bengal Tiger (FL-SAT-03) crossed Chitwan South Geofence. Satellite relayed coordinates to Ground Station and pushed immediate alert to ranger app.' : 'All 5 wildlife collars inside safe boundaries. Click "Simulate Geofence Breach" to test instant satellite alert delivery.'} {/* Dynamic message */}
                            </p> {/* Closes alert body */}
                        </div> {/* Closes Client App preview */}
                    </div> {/* Closes right 4 columns */}
                </div> {/* Closes Map & Inspector row */}

                <div className="rounded-2xl p-6 border" style={{ backgroundColor: PALETTE.jungle800, borderColor: 'rgba(82,183,136,0.3)' }}> {/* 4-Step Workflow diagram from PPT */}
                    <div className="text-xs font-mono uppercase tracking-widest mb-1" style={{ color: PALETTE.earthSand }}>End-to-End Architecture</div> {/* Eyebrow */}
                    <h2 className="text-xl font-bold mb-5" style={{ color: PALETTE.earthCream }}>FAUNALINK 4-Step Satellite Communication Workflow</h2> {/* Heading */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"> {/* 4-column workflow grid */}
                        {workflowSteps.map((item) => { // Maps over the 4 workflow stages
                            const isLit = workflowStep >= item.step; // Highlights step progressively during simulation
                            return ( // Returns step card
                                <div key={item.step} className="p-4 rounded-xl border transition-all" style={{ backgroundColor: isLit ? 'rgba(82,183,136,0.18)' : PALETTE.jungle950, borderColor: isLit ? PALETTE.earthAmber : 'rgba(82,183,136,0.25)' }}> {/* Step box */}
                                    <div className="text-xs font-mono font-bold mb-1" style={{ color: isLit ? PALETTE.earthAmber : PALETTE.canopyMint }}>STEP 0{item.step}</div> {/* Step number */}
                                    <h3 className="font-bold text-sm" style={{ color: PALETTE.earthCream }}>{item.title}</h3> {/* Step title */}
                                    <p className="text-xs mt-1.5 leading-relaxed" style={{ color: PALETTE.canopyLight }}>{item.desc}</p> {/* Step description */}
                                </div> // Closes step box
                            ); // Ends map return
                        })} {/* Closes workflowSteps map */}
                    </div> {/* Closes 4-column grid */}
                </div> {/* Closes 4-Step Workflow section */}

                <div className="rounded-2xl p-6 border" style={{ backgroundColor: PALETTE.jungle800, borderColor: 'rgba(212,163,115,0.4)' }}> {/* 3 ESP32 Wi-Fi System & MAC Address Placeholder Registry */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5"> {/* Registry header row */}
                        <div> {/* Title stack */}
                            <div className="text-xs font-mono uppercase tracking-widest" style={{ color: PALETTE.earthAmber }}>Hardware Architecture Reference (Wi-Fi Prototype Link)</div> {/* Eyebrow */}
                            <h2 className="text-xl font-bold" style={{ color: PALETTE.earthCream }}>ESP32 Module MAC Address Registry (3-Board Setup)</h2> {/* Heading */}
                            <p className="text-xs mt-1" style={{ color: PALETTE.canopyLight }}>Placeholder slots for your 3 ESP32 boards (Collar/Field Node, Satellite Module, and Ground Station) that communicate over Wi-Fi to your companion app.</p> {/* Explanation */}
                        </div> {/* Closes title stack */}
                        <button onClick={saveMacSlots} className="px-4 py-2.5 rounded-xl font-bold text-xs font-mono self-start md:self-auto" style={{ backgroundColor: PALETTE.earthAmber, color: PALETTE.jungle950 }}> {/* Save MACs button */}
                            Save MAC Placeholders {/* Button text */}
                        </button> {/* Closes Save button */}
                    </div> {/* Closes header row */}

                    {macSavedNotice && ( // Displays save confirmation banner when triggered
                        <div className="mb-4 px-4 py-2 rounded-lg text-xs font-mono" style={{ backgroundColor: 'rgba(82,183,136,0.2)', color: PALETTE.canopyMint }}>{macSavedNotice}</div> // Notice banner
                    )} {/* Ends conditional notice */}

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4"> {/* 3-column grid for the 3 ESP32 MAC slots */}
                        <div className="p-4 rounded-xl border" style={{ backgroundColor: PALETTE.jungle950, borderColor: 'rgba(82,183,136,0.3)' }}> {/* ESP32 #1: Wildlife Collar / Field Node */}
                            <label className="block text-xs font-mono font-bold mb-1" style={{ color: PALETTE.canopyMint }}>ESP32 #1 // WILDLIFE COLLAR &amp; GPS NODE</label> {/* Label */}
                            <input type="text" value={macSlots.collar} onChange={(e) => setMacSlots({ ...macSlots, collar: formatMacInput(e.target.value) })} placeholder="XX:XX:XX:XX:XX:XX" className="w-full px-3 py-2 rounded-lg border font-mono text-sm tracking-wider" style={{ backgroundColor: PALETTE.jungle800, borderColor: 'rgba(82,183,136,0.4)', color: PALETTE.earthCream }} /> {/* MAC input */}
                            <p className="text-[11px] mt-1.5" style={{ color: PALETTE.canopyLight }}>Reads GPS coordinates &amp; checks geofence boundary.</p> {/* Role note */}
                        </div> {/* Closes ESP32 #1 */}

                        <div className="p-4 rounded-xl border" style={{ backgroundColor: PALETTE.jungle950, borderColor: 'rgba(233,196,106,0.35)' }}> {/* ESP32 #2: Satellite Module */}
                            <label className="block text-xs font-mono font-bold mb-1" style={{ color: PALETTE.earthAmber }}>ESP32 #2 // SATELLITE MODULE (DHT11 + SOLAR)</label> {/* Label */}
                            <input type="text" value={macSlots.satellite} onChange={(e) => setMacSlots({ ...macSlots, satellite: formatMacInput(e.target.value) })} placeholder="XX:XX:XX:XX:XX:XX" className="w-full px-3 py-2 rounded-lg border font-mono text-sm tracking-wider" style={{ backgroundColor: PALETTE.jungle800, borderColor: 'rgba(233,196,106,0.45)', color: PALETTE.earthCream }} /> {/* MAC input */}
                            <p className="text-[11px] mt-1.5" style={{ color: PALETTE.canopyLight }}>Relays geofence alert + DHT11 self-monitoring telemetry.</p> {/* Role note */}
                        </div> {/* Closes ESP32 #2 */}

                        <div className="p-4 rounded-xl border" style={{ backgroundColor: PALETTE.jungle950, borderColor: 'rgba(212,163,115,0.35)' }}> {/* ESP32 #3: Ground Station Receiver */}
                            <label className="block text-xs font-mono font-bold mb-1" style={{ color: PALETTE.earthSand }}>ESP32 #3 // GROUND STATION SYSTEM</label> {/* Label */}
                            <input type="text" value={macSlots.ground} onChange={(e) => setMacSlots({ ...macSlots, ground: formatMacInput(e.target.value) })} placeholder="XX:XX:XX:XX:XX:XX" className="w-full px-3 py-2 rounded-lg border font-mono text-sm tracking-wider" style={{ backgroundColor: PALETTE.jungle800, borderColor: 'rgba(212,163,115,0.45)', color: PALETTE.earthCream }} /> {/* MAC input */}
                            <p className="text-[11px] mt-1.5" style={{ color: PALETTE.canopyLight }}>Receives satellite packet via Wi-Fi &amp; pushes to client app.</p> {/* Role note */}
                        </div> {/* Closes ESP32 #3 */}
                    </div> {/* Closes 3-column MAC grid */}
                </div> {/* Closes MAC Registry section */}

                <div className="pt-6 border-t flex items-center justify-between" style={{ borderColor: 'rgba(82,183,136,0.2)' }}> {/* Bottom navigation */}
                    <button onClick={() => onNavigate('sdg')} className="px-4 py-2.5 rounded-xl border text-sm font-medium" style={{ backgroundColor: PALETTE.jungle800, borderColor: 'rgba(82,183,136,0.3)', color: PALETTE.canopyLight }}>&larr; SDG No. 15</button> {/* Back button */}
                    <button onClick={() => onNavigate('impact')} className="px-5 py-2.5 rounded-xl font-bold text-sm" style={{ backgroundColor: PALETTE.canopyMint, color: PALETTE.jungle950 }}>Next: Impact &amp; Vision &rarr;</button> {/* Next button */}
                </div> {/* Closes bottom navigation */}
            </div> {/* Closes content stack */}
        </section> // Closes DemonstrationPage section
    ); // Ends DemonstrationPage JSX return
} // Closes DemonstrationPage component

function ImpactPage({ onNavigate }) { // PAGE 6: Impact, Key Features, Vision + Layout & Google Firebase Hosting Guide
    const [copiedCmd, setCopiedCmd] = useState(false); // Tracks whether Firebase CLI commands were copied to clipboard
    const firebaseCommands = `npm install -g firebase-tools\nfirebase login\nfirebase init hosting\nnpm run build\nfirebase deploy`; // Firebase Hosting CLI deployment sequence

    const handleCopyFirebase = () => { // Copies Firebase Hosting commands to clipboard
        navigator.clipboard?.writeText(firebaseCommands); // Writes commands to system clipboard
        setCopiedCmd(true); // Shows Copied confirmation
        setTimeout(() => setCopiedCmd(false), 2500); // Resets button label after 2.5s
    }; // Closes handleCopyFirebase

    return ( // Renders ImpactPage JSX
        <section className="py-12 lg:py-16 min-h-[calc(100vh-4rem)]" style={{ backgroundColor: PALETTE.jungle950 }}> {/* Section container */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12"> {/* Centered content wrapper */}
                <div> {/* Page header block */}
                    <div className="text-xs font-mono uppercase tracking-widest mb-2" style={{ color: PALETTE.earthSand }}>Conservation Outcomes &amp; Deployment</div> {/* Eyebrow */}
                    <h1 className="text-3xl sm:text-4xl font-bold" style={{ color: PALETTE.earthCream }}>Impact, Key Features &amp; Restore Earth Vision</h1> {/* Heading */}
                    <p className="mt-2 max-w-3xl" style={{ color: PALETTE.canopyLight }}>By bridging remote wildlife habitats with instant satellite communication, FAUNALINK empowers rangers, researchers, and local communities to protect biodiversity before it is too late.</p> {/* Subtitle */}
                </div> {/* Closes header block */}

                <div className="rounded-2xl p-6 border" style={{ backgroundColor: PALETTE.jungle800, borderColor: 'rgba(82,183,136,0.3)' }}> {/* 8 Key Features from PPT section */}
                    <h2 className="text-xl font-bold mb-5" style={{ color: PALETTE.earthCream }}>FAUNALINK Key Features</h2> {/* Section heading */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"> {/* 4-column feature cards */}
                        {KEY_FEATURES.map((feat, idx) => ( // Maps over all 8 presentation key features
                            <div key={idx} className="p-4 rounded-xl border flex items-start space-x-3" style={{ backgroundColor: PALETTE.jungle950, borderColor: 'rgba(82,183,136,0.25)' }}> {/* Feature card */}
                                <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-mono font-bold shrink-0" style={{ backgroundColor: PALETTE.canopyMint, color: PALETTE.jungle950 }}>&#10003;</span> {/* Checkmark badge */}
                                <p className="text-xs leading-relaxed" style={{ color: PALETTE.earthCream }}>{feat}</p> {/* Feature description */}
                            </div> // Closes feature card
                        ))} {/* Closes KEY_FEATURES map */}
                    </div> {/* Closes 4-column grid */}
                </div> {/* Closes Key Features section */}

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8"> {/* Vision Roadmap (7 cols) & Firebase Hosting Guide (5 cols) */}
                    <div className="lg:col-span-7 rounded-2xl p-6 border space-y-5" style={{ backgroundColor: PALETTE.jungle800, borderColor: 'rgba(233,196,106,0.35)' }}> {/* Vision + System Layout card */}
                        <div> {/* Vision header */}
                            <div className="text-xs font-mono uppercase" style={{ color: PALETTE.earthAmber }}>2026–2030 Roadmap</div> {/* Eyebrow */}
                            <h2 className="text-xl font-bold" style={{ color: PALETTE.earthCream }}>Vision &amp; End-to-End System Layout</h2> {/* Heading */}
                        </div> {/* Closes header */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-xs"> {/* 3-phase vision milestones */}
                            <div className="p-4 rounded-xl border" style={{ backgroundColor: PALETTE.jungle950, borderColor: 'rgba(82,183,136,0.25)' }}> {/* Phase 1 */}
                                <div className="font-mono font-bold mb-1" style={{ color: PALETTE.canopyMint }}>PHASE 1 // 2026</div> {/* Year tag */}
                                <div className="font-bold mb-1" style={{ color: PALETTE.earthCream }}>ESP32 Prototype &amp; Demo</div> {/* Milestone title */}
                                <p style={{ color: PALETTE.canopyLight }}>Field-test 3-node ESP32 GPS geofencing, DHT11 self-monitoring, and solar battery charging.</p> {/* Milestone detail */}
                            </div> {/* Closes Phase 1 */}
                            <div className="p-4 rounded-xl border" style={{ backgroundColor: PALETTE.jungle950, borderColor: 'rgba(233,196,106,0.25)' }}> {/* Phase 2 */}
                                <div className="font-mono font-bold mb-1" style={{ color: PALETTE.earthAmber }}>PHASE 2 // 2028</div> {/* Year tag */}
                                <div className="font-bold mb-1" style={{ color: PALETTE.earthCream }}>Protected Reserve Pilot</div> {/* Milestone title */}
                                <p style={{ color: PALETTE.canopyLight }}>Deploy lightweight solar GPS collars across Chitwan &amp; Bardia corridors to prevent human-wildlife conflict.</p> {/* Milestone detail */}
                            </div> {/* Closes Phase 2 */}
                            <div className="p-4 rounded-xl border" style={{ backgroundColor: PALETTE.jungle950, borderColor: 'rgba(212,163,115,0.25)' }}> {/* Phase 3 */}
                                <div className="font-mono font-bold mb-1" style={{ color: PALETTE.earthSand }}>PHASE 3 // 2030</div> {/* Year tag */}
                                <div className="font-bold mb-1" style={{ color: PALETTE.earthCream }}>Restore Earth Network</div> {/* Milestone title */}
                                <p style={{ color: PALETTE.canopyLight }}>Scale multi-reserve satellite wildlife telemetry supporting global UN SDG 15 biodiversity recovery.</p> {/* Milestone detail */}
                            </div> {/* Closes Phase 3 */}
                        </div> {/* Closes 3-phase grid */}

                        <div className="p-4 rounded-xl border font-mono text-xs text-center" style={{ backgroundColor: PALETTE.jungle950, borderColor: 'rgba(82,183,136,0.3)', color: PALETTE.earthCream }}> {/* Architecture layout flow diagram */}
                            [GPS Collar + ESP32] &xrarr; [Satellite Module (DHT11 + Solar)] &xrarr; [Ground Station] &xrarr; [Client Ranger App] {/* End-to-end flow */}
                        </div> {/* Closes flow diagram */}
                    </div> {/* Closes Vision card */}

                    <div className="lg:col-span-5 rounded-2xl p-6 border flex flex-col justify-between" style={{ backgroundColor: PALETTE.jungle800, borderColor: 'rgba(82,183,136,0.35)' }}> {/* Google Firebase Hosting Deployment card */}
                        <div> {/* Firebase guide header & CLI snippet */}
                            <div className="flex items-center justify-between mb-2"> {/* Header row */}
                                <span className="text-xs font-mono uppercase" style={{ color: PALETTE.earthAmber }}>Cloud Deployment</span> {/* Eyebrow */}
                                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold" style={{ backgroundColor: 'rgba(233,196,106,0.2)', color: PALETTE.earthAmber }}>FIREBASE HOSTING</span> {/* Badge */}
                            </div> {/* Closes header row */}
                            <h2 className="text-xl font-bold" style={{ color: PALETTE.earthCream }}>Host Using Google Firebase</h2> {/* Heading */}
                            <p className="text-xs mt-1 mb-4" style={{ color: PALETTE.canopyLight }}>Deploy this multi-page FAUNALINK React application globally on Google Firebase Hosting in 5 commands:</p> {/* Instructions */}
                            <pre className="p-4 rounded-xl border font-mono text-xs overflow-x-auto leading-relaxed" style={{ backgroundColor: PALETTE.jungle950, borderColor: 'rgba(82,183,136,0.3)', color: PALETTE.canopyMint }}> {/* CLI command block */}
                                {firebaseCommands} {/* Displays Firebase CLI commands */}
                            </pre> {/* Closes pre block */}
                        </div> {/* Closes top block */}
                        <button onClick={handleCopyFirebase} className="w-full mt-4 py-2.5 rounded-xl font-bold text-xs font-mono transition" style={{ backgroundColor: PALETTE.canopyMint, color: PALETTE.jungle950 }}> {/* Copy CLI commands button */}
                            {copiedCmd ? '✓ Copied Firebase CLI Commands!' : 'Copy Firebase Hosting Commands'} {/* Dynamic button label */}
                        </button> {/* Closes copy button */}
                    </div> {/* Closes Firebase card */}
                </div> {/* Closes Vision & Firebase row */}

                <div className="pt-8 border-t flex items-center justify-between" style={{ borderColor: 'rgba(82,183,136,0.2)' }}> {/* Bottom navigation */}
                    <button onClick={() => onNavigate('demonstration')} className="px-4 py-2.5 rounded-xl border text-sm font-medium" style={{ backgroundColor: PALETTE.jungle800, borderColor: 'rgba(82,183,136,0.3)', color: PALETTE.canopyLight }}>&larr; Project Demonstration</button> {/* Back button */}
                    <button onClick={() => onNavigate('home')} className="px-5 py-2.5 rounded-xl font-bold text-sm" style={{ backgroundColor: PALETTE.earthAmber, color: PALETTE.jungle950 }}>Back to Home Canopy &#8593;</button> {/* Return Home button */}
                </div> {/* Closes bottom navigation */}
            </div> {/* Closes content wrapper */}
        </section> // Closes ImpactPage section
    ); // Ends ImpactPage JSX return
} // Closes ImpactPage component

export default function App() { // Main root React component orchestrating the splash loader, multi-page navigation, and footer
    const [showIntro, setShowIntro] = useState(true); // Controls visibility of the Leaf Canopy + Pop-Out Animals intro loader
    const [activePage, setActivePage] = useState('home'); // Tracks active page route ('home', 'innovators', 'problem', 'sdg', 'demonstration', 'impact')
    const [selectedAnimalId, setSelectedAnimalId] = useState('tiger'); // Shares selected wildlife species between Home and Demonstration map

    const navigateTo = (pageId) => { // Switches active page and scrolls smoothly to top of viewport
        setActivePage(pageId); // Updates active route state
        window.scrollTo({ top: 0, behavior: 'smooth' }); // Scrolls window to top
    }; // Closes navigateTo

    return ( // Renders root application JSX
        <div className="min-h-screen flex flex-col font-sans antialiased" style={{ backgroundColor: PALETTE.jungle950, color: PALETTE.earthCream }}> {/* Root application shell */}
            <IntroLoader visible={showIntro} onComplete={() => setShowIntro(false)} /> {/* Fullscreen Leaf & Pop-Out Animals loading splash screen */}
            <Navbar activePage={activePage} onNavigate={navigateTo} onReplayIntro={() => setShowIntro(true)} /> {/* Sticky top multi-page navigation bar */}

            <main className="flex-grow"> {/* Main route switch container */}
                {activePage === 'home' && <HomePage onNavigate={navigateTo} onSelectAnimal={setSelectedAnimalId} />} {/* Renders Page 1: Home */}
                {activePage === 'innovators' && <InnovatorsPage onNavigate={navigateTo} />} {/* Renders Page 2: Innovators */}
                {activePage === 'problem' && <ProblemPage onNavigate={navigateTo} />} {/* Renders Page 3: Problem */}
                {activePage === 'sdg' && <SdgPage onNavigate={navigateTo} />} {/* Renders Page 4: SDG No. 15 */}
                {activePage === 'demonstration' && <DemonstrationPage onNavigate={navigateTo} selectedAnimalId={selectedAnimalId} onSelectAnimal={setSelectedAnimalId} />} {/* Renders Page 5: Project Demonstration */}
                {activePage === 'impact' && <ImpactPage onNavigate={navigateTo} />} {/* Renders Page 6: Impact & Vision */}
            </main> {/* Closes main route container */}

            <footer className="border-t py-6 px-4 text-center text-xs font-mono" style={{ backgroundColor: PALETTE.jungle900, borderColor: 'rgba(82,183,136,0.22)', color: PALETTE.canopyLight }}> {/* Persistent botanical footer */}
                <p>FAUNALINK — Wildlife Tracking System Using Satellite Communication // Theme: <span style={{ color: PALETTE.earthAmber }}>RESTORE EARTH</span> (UN SDG No. 15: Life on Land)</p> {/* Footer credit line */}
            </footer> {/* Closes footer */}
        </div> // Closes root application shell
    ); // Ends App JSX return
} // Closes App component