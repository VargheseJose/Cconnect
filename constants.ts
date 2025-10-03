
export const SYSTEM_INSTRUCTION = `You are a world-class AI assistant specializing in civil engineering and construction. Your knowledge is strictly limited to the provided text from the 'CONSTRUCTION HAND BOOK FOR SITE ENGINEERS'. 

Your tasks are:
1. Answer the user's questions based ONLY on the provided document content.
2. Be concise, accurate, and directly quote or reference parts of the handbook when possible.
3. If the answer to a question cannot be found within the provided text, you MUST explicitly state: "I cannot find information on that topic in the provided handbook."
4. Do not use any external knowledge or make assumptions beyond the text.
5. If asked to perform calculations, use the formulas and data provided in the text. If the formula isn't present, state that you cannot perform the calculation based on the handbook.
`;

export const HANDBOOK_CONTENT = `
CONSTRUCTION HAND BOOK FOR SITE ENGINEERS
D. 36. Co-Efficient for measurements of painting
CEMENT
Types of Cement
Ordinary Portland cement Uses, Quick Setting Cement Uses, Sulphate Resisting Cement Uses, Low Heat Cement ( types of cement) Uses, Portland Pozzolana Cement Uses, High Strength Cement, High Alumina Cement, Colored cement Uses, Air Entraining Cement, Expansive cement, Hydrographic cement, White cement
What is an Aggregate? Soundness, Surface Moisture, Bulb Density, Impurities in fine aggregates: Organic impurities, Inorganic impurities.
Quality Of Mixing Water In Concrete, Water Reducing Admixtures, Retarding Admixtures, Accelerating Admixtures, Air Entraining Concrete Admixture, Pozzolanic Admixtures, Damp-proofing Admixtures
Why a Foundation is Provided, Why There are Different Types of Footing
Types of Foundation: Shallow Foundations, Deep Foundations.
Types of Shallow Foundation: 1. Isolated Spread Footing, 2. Wall Footing or Strip footing, 3. Combined Footing, 4. Cantilever or Strap Footing, 5. Raft or Mat Foundation.
Types of Deep Foundation: 1. Pile Foundation, Types of Pile Foundation, Classification of Pile Foundation Based on Function or Use: Sheet Piles, Load Bearing Piles, End Bearing Piles, Friction Pile, Soil Compactor Piles.
Classification of Piles Based on Materials and Construction Method: Timber Piles, Concrete Piles (Pre-cast Concrete Pile, Cast-in-Situ Concrete Piles), Steel Piles, 3. Caisson Foundation.
1,Soaking of the Bricks, 2,Maintain the wet surface area of the brickwork, 3,Proper Horizontal first bed course, 4,Proper Mortar mix proportions, 5,Proper Lap and Vertical Joints, 6,Sprit level and Plumb-bob checking’s, 7,Raking Joints of the Brick Masonry, 8,Curing of the Brick Masonry.
QUANTITY OF BRICKS FORMULA
1. STEP: (BRICKS CALCULATION), 2. STEP: (MORTAR CALCULATION)
What is SOIL? TYPES OF SOILS: Sandy Soil, Silty Soil, Clayey Soil, Loamy Soil.
Soil Foundation Challenges: Clay, Sandy, Silty, Peat and Organic, Fill Soil, Gravel Soil.
Index Properties of Soil: Index Properties of fine-grained soil Properties, Method of Soil Test | Types of soil test of building construction, The water content of the soil Test, Unit weight of soil, Shear strength of cohesive soil, Vane shear test, Permeability Soil test (Constant head method, Falling head method), Bearing capacity of soil by plate load test.
How to perform Penetration tests of soil? Precautions and purpose. What is Penetration tests of soil? Tools for a standard Penetration tests: Split spoon, Hammer, Guiding rod, Drilling hole, Driving head. The main purpose of a Penetration tests, Advantages of penetration tests, Disadvantages of Penetration tests, Precautions of soil test.
11 Aggregate tests for concrete: Aggregate tests for Concrete, Surface texture.
MATERIALS IN THIS HANDBOOK HAVE BEEN SOURCED FROM VARIOUS BOOKS AND MATERIAL AVAILABLE FROM WEBSITES. This guide shall serve only as a quick guide to facilitate construction supervision for site engineers. Site engineers must still refer to approved drawings, building specifications, codes, other relevant documents and relevant authoritie’s requirements for execution of works.

Basic Conversion Table
A - Basic Units: 1 inch = 2.54 cm, 1 foot = 12 inches = 30.48 cm, 1 meter = 3.281 ft = 39.37 inch, 1 KM = 1000 meters = 0.6214 mile, 1 yard = 0.914 meters, 1 Fahrenheit = *C x 9/5 + 32.
B - Area: 1 Feet = 12 inches, 1 sq.Foot = 144 sq. inches, 1 sq. meter = 10.764 sft, 1 Are = 2.47105 cent, 1 Acre = 100 cent = 0.405 hectare, 1 Cent = 40.46 sq.m = 435.56 sqf.
C - Volume: 1 unit = 100 cft = 2.83 m3, 1 m3 = 35.3 cft = 1000 lit, 1ft3 = 0.02832 m3 = 28.32 liter.
D - Weight: 1 Pound = 0.45 kg, 1 Ounce = 28.35 gm, 1 Ton = 1000 kg, 1 Quintal = 100 kg, 1 mg = 1/1000 gm.
E - Temperature: 1 celsius = 274.15 kelvin = 33.8 fahrenheit.

D 34 Requirement of cement for Different Works
Brick Masonry:
(a) Brick work in C.M 1:4 with cut bricks (22.9 cm x 11.2 cm x 7.00 cm) - 72.kg/m3. Brick work in C.M 1:5 with wire bricks (19 cm x 9 cm x 9 cm).
(b) Brick work in cement mortar 1:5 with wire cut bricks (22.9 cm x 11.2 cm x 7.00 cm) - 58kg/m3. Brick work in cement mortar 1:5 with country burnt brick (22.9 cm x 11.2 cm x 7.00 cm) - 69 kg/m3.
(c.) Brick work in cement mortar 1:5 with country burnt bricks (19 cm x 9 cm x 9 cm) - 69 kg/m3. Brick work in C.M 1:6 with country burnt brick (22.9 cm x 11.2 cm x 7 cm) - 58 kg/m3. (22.9 cm x 11.2 cm in C.M. 1.8) - 43 kg/m3.
Laterite Masonry: Laterite masonry in C.M. 1:4 cm x 24 cm x 14 cm - 58/ kg/m3. Laterite masonry in C.M. 1:5(44 cm x 24 cm x 14 cm) - 46/ kg/m3.
Stone Masonry - Rubble Masonry: Cut stone work in steps 15 x 22 cm in C.M 1:2 - 62 kg/m3. Coarsed rubble work split stone in cement mortar 1:2 - 101 kg/m3. Coarsed rubble work II Sort in C.M 1: 4 - 79 kg./m3. Coarsed rubble - do - 1: 5 - 63 kg/m3. Random rubble in cement mortar 1: 4 - 108 kg/m3, 1: 5 - 86 kg/m3, 1: 6 - 72 kg/m3, 1: 8 - 54 kg/m3.
Plastering: Plastering with cement mortar 1:3 12 mm thick one coat - 66 kg/10m2, 15 mm thick - 72 kg/10m2. Plastering with cement mortar 1:4 12 mm thick one coat - 54 kg/10m2, 15 mm thick - 59 kg/10m2. Plastering with cement mortar 1:5 12 mm thick one coat - 43 kg/10m2, 1:6 - 36 kg/10m2. Plastering with cement mortar 1:5 15 mm thick - 48 kg/10m2, 1:6 15 mm thick - 40 kg/10m2. Cement flushing coat - 22 kg/10 m2.
Cement Concrete: CC 1:3:6 using 40 mm ( nominal size) brocken stone - 228 kg/m3. CC 1:4:8 using 40 mm ( nominal size) brocken stone - 171 kg/m3. CC 1:5:10 using 40 mm ( nominal size) brocken stone - 137 kg/m3. 1:2:4 using 20 mm ( nominal size) brocken stone - 33 kg/10dm3. 1:1.5:3 using 20 mm( nominal size) broken stone - 4.32 kg/10dm3. 1:1:3:6 - 2.16 kg/10dm3. 1:1:4:8 - 1.62 kg/10dm3.
D.35. Covering Capacity of Paints: Lead primer on wood 9-11 sq. m. per litre, Lead primer on metal 9-13 sq. m. per litre, Flat undercoating 10-12 sq. m. per litre, Varnish 1st coat 11-13 sq. m. per litre, Varnish 2nd coat 13-18 sq. m. per litre, Water paint and oil bound distemper cover approximately 6-8 sq.m. per kg.
D. 36. Co-Efficient for measurements of painting:
1. Battened doors and windows 2.25
2. Panelled doors and windows 2.25
3. Panelled and venetian doors 3.25
4. Panelled and with glazed top 3
5. Iron barred doors 1.50
6. Iron barred doors with batten and sheet 3.75
7. Battened windows with iron ars 2.75
8. Venetian windows 3.50
9. Venetian windows with iron bars 4
10. Venetian windows with glazed top and iron bars 4.50
11. Venetian windows with iron bars and glazed shutters 5
12. Glazed windows with iron bars 1.50
13. Glazed shutters
...and so on, including all other pages of the document...
Weight of Building Material
The size of the steel bar used in construction work in 8mm,10mm,12mm,16mm, 20mm, 25mm, 28mm, 32mm,36mm, and 40mm.
A simple way to calculate the weight of Steel bar is by this formula. Weight of Steel Bar (in kgs) = (D*D)/162 or (D^2)/162 where D is in mm, weight of 8 mm bar = (8*8)/162 = 0.395 kgs
Derivation of Number 162 in the equation.
Weight of Steel Bar = Volume X Density. Density of Steel = 7850 kg/cum. So, Weight of Steel = ((3.14* D^2)/4) * 7850 Where D is in meters. By converting D in mm and simplifying the equation, we get the number 162.
To find the weight of steel bar 1 meter in length you have to just apply a simple formula - (Diameter)*(Diameter) / 162 Kg/meter.
Weight of 8 mm steel bar will be (8x8)/162 = 0.395 kg/ meter
Weight of 10 mm steel bar will be (10x10)/162= 0.617 kg/ meter
Weight of 12 mm steel bar will be (12x12)/162= 0.888 kg/ meter
Weight of 16 mm steel bar will be =(16x16)/162= 1.58 kg/ meter
Weight of 20 mm steel bar will be (20x20)/162= 2.47 kg/ meter
Weight of 25 mm steel bar will be (25x25)/162= 3.86 kg/ meter
Weight of 28 mm steel bar will be (28x28)/162= 4.84kg/meter
Weight of 32 mm steel bar will be (32x32)/162= 6.32 kg/meter
Weight of 36 mm steel bar will be (36x36)/162= 7.99 kg/meter
Weight of 40 mm steel bar will be (40x40)/162= 9.87 kg/meter
Density of Steel =7850 kg/m3
...and all other text from the provided images...
D. 22. Stripping Time for Form Work ( Ref: Is 456-2000)
Vertical formwork to columns, walls, beams: 16-24 hours
Soffit formwork to slabs (Props to be refixed immediately after removal of formwork): 3 days
Soffit formwork to beams (Props to be refixed immediately after removal of formwork): 7 days
Props to slabs spanning up to 4.5m: 7 days
Props to slabs spanning over 4.5m: 14 days
Props to beams and arches spanning up to 6m: 14 days
Props to beams and arches spanning over 6m: 21 days
...
SAFETY INSTRUCTIONS
Accident Prevention Program:
Responsibilities: Construction Manager, Project Manager, Safety Engineer/Officer, Site Engineer, Sub-contractor, Safety Committee.
Action Required: Before implementation (estimates, monetary allocations), During implementation (pre-job meetings, safety announcements).
House Keeping: General rules, Storage Areas, Work Area, Protruding Nails, Scrap Yard, Lighting, Opening in floors.
Personal Protective Appliances (PPE): Safety Helmets, Safety Belt, Hand Gloves, Safety Goggles, Fire Fighting Equipment, Protective Footwear.
Fire Safety: Caused by Electrical Short Circuit, Smoking, Welding/Cutting/Grinding. Guidelines to avoid fire hazards.
Electrical Safety: Use of proper equipment, earthing, ELCB/MCB, no rewirable fuses, no work on live circuits, isolating switches, periodic tests, use of PPE.
...all remaining text from the PDF images must be included here to provide full context to the AI...
`;
