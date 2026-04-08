// ===== CARS DATA (100 Cars with Real Images) =====
const carsData = [
    // SPORTS CARS (18)
    {
        id: 1,
        name: "Porsche 911",
        icon: "fas fa-flag-checkered",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=300&fit=crop",
        category: "sports",
        description: "The Porsche 911 is an iconic sports car with a rear-engine layout. It delivers exceptional handling and acceleration on both roads and tracks.",
        fact: "The 911 Turbo S can go from 0-60 mph in just 2.6 seconds!"
    },
    {
        id: 2,
        name: "BMW M3",
        icon: "fas fa-flag-checkered",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&h=300&fit=crop",
        category: "sports",
        description: "The BMW M3 is a high-performance sports sedan with a turbocharged inline-6 engine. It combines daily usability with track-ready dynamics.",
        fact: "The M3 Competition produces 503 horsepower and reaches 60 mph in 3.8 seconds!"
    },
    {
        id: 3,
        name: "Mercedes AMG GT",
        icon: "fas fa-flag-checkered",
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400&h=300&fit=crop",
        category: "sports",
        description: "The Mercedes-AM GT is a grand tourer with a handcrafted V8 engine. It delivers breathtaking performance with luxurious comfort.",
        fact: "The AMG GT R produces 577 hp and has a top speed of 198 mph!"
    },
    {
        id: 4,
        name: "Chevrolet Corvette",
        icon: "fas fa-flag-checkered",
        image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop",
        category: "sports",
        description: "The Corvette is America's sports car with a mid-engine layout. It offers supercar performance at an accessible price point.",
        fact: "The C8 Corvette Stingray produces 495 hp and costs less than many family sedans!"
    },
    {
        id: 5,
        name: "Audi R8",
        icon: "fas fa-flag-checkered",
        image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=400&h=300&fit=crop",
        category: "sports",
        description: "The Audi R8 features a V10 engine shared with Lamborghini. It delivers exotic supercar performance with everyday drivability.",
        fact: "The R8 V10 Plus produces 602 hp and can reach 60 mph in 3.2 seconds!"
    },
    {
        id: 6,
        name: "Nissan GT-R",
        icon: "fas fa-flag-checkered",
        image: "https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=400&h=300&fit=crop",
        category: "sports",
        description: "The GT-R is known as 'Godzilla' for its dominant performance. Its advanced AWD system and twin-turbo V6 make it a track weapon.",
        fact: "The GT-R NISMO produces 600 hp and can lap the Nürburgring in under 7 minutes!"
    },
    {
        id: 7,
        name: "Toyota Supra",
        icon: "fas fa-flag-checkered",
        image: "https://images.unsplash.com/photo-1627008119017-f89d9704a799?w=500&auto=format&fit=crop&q=60",
        category: "sports",
        description: "The Supra is a legendary sports car revived with BMW collaboration. Its turbocharged inline-6 delivers thrilling performance.",
        fact: "The GR Supra 3.0 produces 382 hp and has a perfect 50:50 weight distribution!"
    },
    {
        id: 8,
        name: "Ford Mustang GT",
        icon: "fas fa-flag-checkered",
        image: "https://images.unsplash.com/photo-1584345604476-8ec5f5c97fc8?w=400&h=300&fit=crop",
        category: "sports",
        description: "The Mustang GT features a powerful V8 engine with rear-wheel drive. It's America's best-selling sports car for over 50 years.",
        fact: "The Mustang GT's 5.0L V8 produces 450 hp and sounds absolutely incredible!"
    },
    {
        id: 9,
        name: "Mazda MX-5 Miata",
        icon: "fas fa-flag-checkered",
        image: "https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=400&h=300&fit=crop",
        category: "sports",
        description: "The Miata is the world's best-selling roadster. Its lightweight design and perfect balance deliver pure driving joy.",
        fact: "The Miata weighs only 2,341 lbs, making it one of the lightest sports cars ever!"
    },
    {
        id: 51,
        name: "Alfa Romeo Giulia Quadrifoglio",
        icon: "fas fa-flag-checkered",
        image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=400&h=300&fit=crop",
        category: "sports",
        description: "The Giulia QV is Alfa Romeo's performance flagship with a Ferrari-derived V6. It combines Italian style with track-focused engineering.",
        fact: "The 2.9L twin-turbo V6 produces 505 hp and was developed by former Ferrari engineers!"
    },
    {
        id: 52,
        name: "Dodge Challenger Hellcat",
        icon: "fas fa-flag-checkered",
        image: "https://images.unsplash.com/photo-1584345604476-8ec5f5c97fc8?w=400&h=300&fit=crop",
        category: "sports",
        description: "The Hellcat is a muscle car icon with supercharged power. It delivers raw American performance with modern technology.",
        fact: "The Hellcat's supercharged V8 produces 717 hp and can do 0-60 in 3.4 seconds!"
    },
    {
        id: 53,
        name: "Lotus Emira",
        icon: "fas fa-flag-checkered",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=300&fit=crop",
        category: "sports",
        description: "The Emira is Lotus's final combustion engine sports car. It delivers pure driving dynamics with stunning British design.",
        fact: "The Emira weighs just 3,097 lbs for optimal handling and agility!"
    },
    {
        id: 54,
        name: "Subaru WRX STI",
        icon: "fas fa-flag-checkered",
        image: "https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=400&h=300&fit=crop",
        category: "sports",
        description: "The WRX STI is a rally-bred performance sedan with symmetrical AWD. It dominates both gravel stages and city streets.",
        fact: "The WRX STI has won the World Rally Championship multiple times!"
    },
    {
        id: 55,
        name: "Honda Civic Type R",
        icon: "fas fa-flag-checkered",
        image: "https://images.unsplash.com/photo-1627008119017-f89d9704a799?w=400&h=300&fit=crop",
        category: "sports",
        description: "The Type R is Honda's hottest hatch with a turbocharged VTEC engine. It's a track weapon with daily practicality.",
        fact: "The Type R holds the FWD lap record at the Nürburgring!"
    },
    {
        id: 56,
        name: "Volkswagen Golf R",
        icon: "fas fa-flag-checkered",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&h=300&fit=crop",
        category: "sports",
        description: "The Golf R is VW's performance hatchback with 4MOTION AWD. It delivers everyday usability with thrilling acceleration.",
        fact: "The Golf R can reach 60 mph in just 4.5 seconds with its DSG transmission!"
    },
    {
        id: 57,
        name: "Jaguar F-Type",
        icon: "fas fa-flag-checkered",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=300&fit=crop",
        category: "sports",
        description: "The F-Type is Jaguar's sports car masterpiece with a supercharged V8. Its British elegance meets raw performance.",
        fact: "The F-Type R produces 575 hp and has an exhaust note that's pure symphony!"
    },
    {
        id: 58,
        name: "Lexus LC 500",
        icon: "fas fa-flag-checkered",
        image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=400&h=300&fit=crop",
        category: "sports",
        description: "The LC 500 is Lexus's grand tourer with a naturally aspirated V8. It combines stunning design with exhilarating performance.",
        fact: "The 5.0L V8 revs to 7,300 rpm and produces an amazing exhaust note!"
    },

    // LUXURY CARS (17)
    {
        id: 10,
        name: "Mercedes S-Class",
        icon: "fas fa-gem",
        image: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=400&h=300&fit=crop",
        category: "luxury",
        description: "The S-Class is Mercedes-Benz's flagship luxury sedan. It features cutting-edge technology and unmatched comfort.",
        fact: "The S-Class has over 50 advanced driver assistance systems!"
    },
    {
        id: 11,
        name: "BMW 7 Series",
        icon: "fas fa-gem",
        image: "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?w=400&h=300&fit=crop",
        category: "luxury",
        description: "The 7 Series combines luxury with advanced technology. Its rear-seat experience rivals first-class airline travel.",
        fact: "The 7 Series has a theater screen with 31-inch 8K display for rear passengers!"
    },
    {
        id: 12,
        name: "Audi A8",
        icon: "fas fa-gem",
        image: "https://images.unsplash.com/photo-1606664515524-ed5f53b3b6e6?w=400&h=300&fit=crop",
        category: "luxury",
        description: "The A8 is Audi's flagship sedan with quattro AWD. It features a sleek design and innovative technology.",
        fact: "The A8 has AI-active suspension that scans the road ahead and adjusts automatically!"
    },
    {
        id: 13,
        name: "Lexus LS",
        icon: "fas fa-gem",
        image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=400&h=300&fit=crop",
        category: "luxury",
        description: "The LS is Lexus's flagship luxury sedan with legendary reliability. It offers serene comfort and refined performance.",
        fact: "The first Lexus LS took 6 years and $1 billion to develop!"
    },
    {
        id: 14,
        name: "Bentley Continental GT",
        icon: "fas fa-gem",
        image: "https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=400&h=300&fit=crop",
        category: "luxury",
        description: "The Continental GT is the ultimate grand tourer. It combines handcrafted luxury with effortless high-speed cruising.",
        fact: "Each Continental GT takes over 100 hours to hand-build in Crewe, England!"
    },
    {
        id: 15,
        name: "Rolls-Royce Ghost",
        icon: "fas fa-gem",
        image: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=400&h=300&fit=crop",
        category: "luxury",
        description: "The Ghost is the most accessible Rolls-Royce. It delivers magical refinement and bespoke craftsmanship.",
        fact: "The Ghost uses over 300 pounds of aluminum in its construction!"
    },
    {
        id: 16,
        name: "Range Rover",
        icon: "fas fa-gem",
        image: "https://images.unsplash.com/photo-1606016159991-dfe4f2741ad9?w=400&h=300&fit=crop",
        category: "luxury",
        description: "The Range Rover is the ultimate luxury SUV. It combines off-road capability with first-class comfort.",
        fact: "The Range Rover was the first vehicle to feature air suspension!"
    },
    {
        id: 17,
        name: "Porsche Panamera",
        icon: "fas fa-gem",
        image: "https://images.unsplash.com/photo-1614162118141-33f1e3d0ff8e?w=400&h=300&fit=crop",
        category: "luxury",
        description: "The Panamera is a luxury sports sedan with sports car DNA. It delivers Porsche performance with four-door practicality.",
        fact: "The Panamera Turbo S E-Hybrid produces 689 hp combined!"
    },
    {
        id: 59,
        name: "Maserati Quattroporte",
        icon: "fas fa-gem",
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400&h=300&fit=crop",
        category: "luxury",
        description: "The Quattroporte is Maserati's luxury flagship with Italian flair. It combines handcrafted luxury with sporting performance.",
        fact: "Each Quattroporte takes 40 days to hand-build in Modena, Italy!"
    },
    {
        id: 60,
        name: "Genesis G90",
        icon: "fas fa-gem",
        image: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=400&h=300&fit=crop",
        category: "luxury",
        description: "The G90 is Genesis's flagship sedan offering exceptional value. It rivals German luxury at a more accessible price.",
        fact: "The G90 comes with a 10-year warranty and complimentary valet service!"
    },
    {
        id: 61,
        name: "Cadillac CT5-V Blackwing",
        icon: "fas fa-gem",
        image: "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?w=400&h=300&fit=crop",
        category: "luxury",
        description: "The Blackwing is Cadillac's ultimate sports sedan with a supercharged V8. It's the fastest Cadillac ever made.",
        fact: "The Blackwing produces 668 hp and can reach 60 mph in 3.4 seconds!"
    },
    {
        id: 62,
        name: "Jaguar XJ",
        icon: "fas fa-gem",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=300&fit=crop",
        category: "luxury",
        description: "The XJ is Jaguar's luxury sedan with British elegance. Its aluminum construction and supercharged engines deliver refined performance.",
        fact: "The XJ's aluminum body saves over 700 pounds compared to steel!"
    },
    {
        id: 63,
        name: "Volvo S90",
        icon: "fas fa-gem",
        image: "https://images.unsplash.com/photo-1606664515524-ed5f53b3b6e6?w=400&h=300&fit=crop",
        category: "luxury",
        description: "The S90 is Volvo's luxury sedan with Scandinavian design. It emphasizes safety, comfort, and minimalist elegance.",
        fact: "The S90 comes with Bowers & Wilkins audio that's considered among the best in class!"
    },
    {
        id: 64,
        name: "Bentley Flying Spur",
        icon: "fas fa-gem",
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400&h=300&fit=crop",
        category: "luxury",
        description: "The Flying Spur is Bentley's four-door luxury sedan with W12 power. It's the pinnacle of chauffeured luxury.",
        fact: "The Flying Spur has 17 speakers in its Naim audio system, each hand-tuned!"
    },
    {
        id: 65,
        name: "Rolls-Royce Phantom",
        icon: "fas fa-gem",
        image: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=400&h=300&fit=crop",
        category: "luxury",
        description: "The Phantom is the ultimate luxury automobile. It represents the absolute pinnacle of automotive refinement.",
        fact: "The Phantom's 'Gallery' dashboard lets you display custom artwork!"
    },
    {
        id: 66,
        name: "Aston Martin DB11",
        icon: "fas fa-gem",
        image: "https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=400&h=300&fit=crop",
        category: "luxury",
        description: "The DB11 is Aston Martin's grand tourer with British elegance. It combines stunning design with Mercedes-AMG power.",
        fact: "The DB11's AeroBlade creates downforce without a visible spoiler!"
    },

    // SUVS (17)
    {
        id: 18,
        name: "Toyota RAV4",
        icon: "fas fa-truck-monster",
        image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400&h=300&fit=crop",
        category: "suv",
        description: "The RAV4 is the best-selling SUV in America. It offers reliability, versatility, and excellent fuel economy.",
        fact: "The RAV4 Hybrid achieves over 40 mpg combined!"
    },
    {
        id: 19,
        name: "Honda CR-V",
        icon: "fas fa-truck-monster",
        image: "https://images.unsplash.com/photo-1568844293986-8d0400f4e947?w=400&h=300&fit=crop",
        category: "suv",
        description: "The CR-V is a compact SUV known for its practicality and reliability. It's perfect for families and daily commuting.",
        fact: "The CR-V has been one of the best-selling SUVs for over 20 years!"
    },
    {
        id: 20,
        name: "Ford Explorer",
        icon: "fas fa-truck-monster",
        image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400&h=300&fit=crop",
        category: "suv",
        description: "The Explorer is a midsize SUV with three-row seating. It offers plenty of space for families and cargo.",
        fact: "The Explorer ST has a twin-turbo V6 producing 400 hp!"
    },
    {
        id: 21,
        name: "Jeep Wrangler",
        icon: "fas fa-truck-monster",
        image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400&h=300&fit=crop",
        category: "suv",
        description: "The Wrangler is the ultimate off-road vehicle with removable doors and roof. It conquers any terrain with ease.",
        fact: "The Wrangler Rubicon can ford water up to 30 inches deep!"
    },
    {
        id: 22,
        name: "Tesla Model Y",
        icon: "fas fa-truck-monster",
        image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=400&h=300&fit=crop",
        category: "suv",
        description: "The Model Y is Tesla's compact electric SUV. It combines practicality with incredible acceleration and tech.",
        fact: "The Model Y was the world's best-selling car in 2023!"
    },
    {
        id: 23,
        name: "Chevrolet Tahoe",
        icon: "fas fa-truck-monster",
        image: "https://images.unsplash.com/photo-1519641471654-76ce01f89a02?w=400&h=300&fit=crop",
        category: "suv",
        description: "The Tahoe is a full-size SUV with V8 power and massive cargo space. It's built for families and towing.",
        fact: "The Tahoe can tow up to 8,400 pounds when properly equipped!"
    },
    {
        id: 24,
        name: "Lamborghini Urus",
        icon: "fas fa-truck-monster",
        image: "https://images.unsplash.com/photo-1621135802920-133df287f89c?w=400&h=300&fit=crop",
        category: "suv",
        description: "The Urus is the world's first super sport utility vehicle. It combines Lamborghini performance with SUV versatility.",
        fact: "The Urus has a twin-turbo V8 producing 641 hp and reaches 60 mph in 3.1 seconds!"
    },
    {
        id: 25,
        name: "BMW X5",
        icon: "fas fa-truck-monster",
        image: "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?w=400&h=300&fit=crop",
        category: "suv",
        description: "The X5 invented the sports activity vehicle segment. It offers luxury, technology, and driving dynamics.",
        fact: "The X5 M Competition produces 617 hp from its twin-turbo V8!"
    },
    {
        id: 26,
        name: "Mercedes GLE",
        icon: "fas fa-truck-monster",
        image: "https://images.unsplash.com/photo-1519641471654-76ce01f89a02?w=400&h=300&fit=crop",
        category: "suv",
        description: "The GLE is a luxury midsize SUV with advanced technology. It delivers comfort, space, and Mercedes quality.",
        fact: "The GLE has E-Active Body Control that can free the vehicle from sand!"
    },
    {
        id: 67,
        name: "Porsche Cayenne",
        icon: "fas fa-truck-monster",
        image: "https://images.unsplash.com/photo-1614162118141-33f1e3d0ff8e?w=400&h=300&fit=crop",
        category: "suv",
        description: "The Cayenne is Porsche's performance SUV with sports car DNA. It delivers thrilling dynamics with practical versatility.",
        fact: "The Cayenne Turbo GT can reach 60 mph in 3.1 seconds!"
    },
    {
        id: 68,
        name: "Audi Q8",
        icon: "fas fa-truck-monster",
        image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=400&h=300&fit=crop",
        category: "suv",
        description: "The Q8 is Audi's flagship coupe-SUV with striking design. It combines luxury with advanced technology.",
        fact: "The RS Q8 has a twin-turbo V8 producing 591 hp!"
    },
    {
        id: 69,
        name: "Mercedes G-Class",
        icon: "fas fa-truck-monster",
        image: "https://images.unsplash.com/photo-1606016159991-dfe4f2741ad9?w=400&h=300&fit=crop",
        category: "suv",
        description: "The G-Wagon is an icon of luxury and capability. Its boxy design and three locking differentials conquer any terrain.",
        fact: "The G-Class has been in production since 1979 with minimal design changes!"
    },
    {
        id: 70,
        name: "Land Rover Defender",
        icon: "fas fa-truck-monster",
        image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400&h=300&fit=crop",
        category: "suv",
        description: "The Defender is an off-road legend reborn for the modern era. It combines rugged capability with contemporary luxury.",
        fact: "The Defender can wade through water up to 35.4 inches deep!"
    },
    {
        id: 71,
        name: "Jeep Grand Cherokee",
        icon: "fas fa-truck-monster",
        image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400&h=300&fit=crop",
        category: "suv",
        description: "The Grand Cherokee is a premium midsize SUV with serious off-road capability. It balances luxury with adventure readiness.",
        fact: "The Trackhawk variant has a Hellcat V8 producing 707 hp!"
    },
    {
        id: 72,
        name: "Volvo XC90",
        icon: "fas fa-truck-monster",
        image: "https://images.unsplash.com/photo-1606664515524-ed5f53b3b6e6?w=400&h=300&fit=crop",
        category: "suv",
        description: "The XC90 is Volvo's flagship SUV with Scandinavian luxury. It's renowned for safety and elegant design.",
        fact: "The XC90 has one of the lowest fatality rates of any vehicle!"
    },
    {
        id: 73,
        name: "Mazda CX-5",
        icon: "fas fa-truck-monster",
        image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400&h=300&fit=crop",
        category: "suv",
        description: "The CX-5 is a compact SUV that prioritizes driving enjoyment. Its premium interior rivals more expensive competitors.",
        fact: "The CX-5 has won over 50 awards from automotive journalists worldwide!"
    },
    {
        id: 74,
        name: "Acura MDX",
        icon: "fas fa-truck-monster",
        image: "https://images.unsplash.com/photo-1568844293986-8d0400f4e947?w=400&h=300&fit=crop",
        category: "suv",
        description: "The MDX is Acura's three-row luxury SUV with sporty handling. It offers premium features at a competitive price.",
        fact: "The MDX Type S has a turbo V6 producing 355 hp with SH-AWD!"
    },

    // ELECTRIC CARS (16)
    {
        id: 27,
        name: "Tesla Model S",
        icon: "fas fa-bolt",
        image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=400&h=300&fit=crop",
        category: "electric",
        description: "The Model S revolutionized the automotive industry. It offers incredible range, performance, and Autopilot technology.",
        fact: "The Model S Plaid produces 1,020 hp and does 0-60 in 1.99 seconds!"
    },
    {
        id: 28,
        name: "Tesla Model 3",
        icon: "fas fa-bolt",
        image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=400&h=300&fit=crop",
        category: "electric",
        description: "The Model 3 made electric cars accessible to the masses. It's the best-selling electric car globally.",
        fact: "Over 1 million Model 3s have been sold worldwide!"
    },
    {
        id: 29,
        name: "Rivian R1T",
        icon: "fas fa-bolt",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
        category: "electric",
        description: "The R1T is an electric adventure truck. It combines off-road capability with zero-emission driving.",
        fact: "The R1T has a gear tunnel that stores 11 cubic feet of gear!"
    },
    {
        id: 30,
        name: "Ford F-150 Lightning",
        icon: "fas fa-bolt",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
        category: "electric",
        description: "The Lightning is America's electric workhorse. It can power your home and has a massive frunk.",
        fact: "The Lightning can power your home for up to 3 days during an outage!"
    },
    {
        id: 31,
        name: "Porsche Taycan",
        icon: "fas fa-bolt",
        image: "https://images.unsplash.com/photo-1614162118141-33f1e3d0ff8e?w=400&h=300&fit=crop",
        category: "electric",
        description: "The Taycan is Porsche's electric sports car. It delivers thrilling performance with 800V charging architecture.",
        fact: "The Taycan can charge from 5-80% in just 22.5 minutes!"
    },
    {
        id: 32,
        name: "Audi e-tron GT",
        icon: "fas fa-bolt",
        image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=400&h=300&fit=crop",
        category: "electric",
        description: "The e-tron GT is Audi's electric grand tourer. It shares its platform with the Porsche Taycan.",
        fact: "The RS e-tron GT produces 637 hp and has a range of 232 miles!"
    },
    {
        id: 33,
        name: "BMW i4",
        icon: "fas fa-bolt",
        image: "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?w=400&h=300&fit=crop",
        category: "electric",
        description: "The i4 is BMW's electric gran coupe. It combines sporty handling with practical four-door design.",
        fact: "The i4 M50 produces 536 hp and has a range of 227 miles!"
    },
    {
        id: 34,
        name: "Lucid Air",
        icon: "fas fa-bolt",
        image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=400&h=300&fit=crop",
        category: "electric",
        description: "The Lucid Air is a luxury electric sedan with record-breaking range. It challenges Tesla at the top.",
        fact: "The Lucid Air Grand Touring has an EPA range of 516 miles!"
    },
    {
        id: 75,
        name: "Hyundai Ioniq 5",
        icon: "fas fa-bolt",
        image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=400&h=300&fit=crop",
        category: "electric",
        description: "The Ioniq 5 is Hyundai's retro-futuristic EV with ultra-fast charging. Its unique design stands out in the EV market.",
        fact: "The Ioniq 5 can charge from 10-80% in just 18 minutes!"
    },
    {
        id: 76,
        name: "Kia EV6",
        icon: "fas fa-bolt",
        image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=400&h=300&fit=crop",
        category: "electric",
        description: "The EV6 is Kia's performance EV with striking design. It shares technology with Hyundai but has its own character.",
        fact: "The EV6 GT produces 576 hp and does 0-60 in 3.4 seconds!"
    },
    {
        id: 77,
        name: "Mercedes EQS",
        icon: "fas fa-bolt",
        image: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=400&h=300&fit=crop",
        category: "electric",
        description: "The EQS is Mercedes's electric flagship with the Hyperscreen. It's the S-Class of electric vehicles.",
        fact: "The Hyperscreen spans 56 inches across the entire dashboard!"
    },
    {
        id: 78,
        name: "BMW iX",
        icon: "fas fa-bolt",
        image: "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?w=400&h=300&fit=crop",
        category: "electric",
        description: "The iX is BMW's flagship electric SUV with futuristic design. It combines luxury with cutting-edge technology.",
        fact: "The iX has a hexagonal steering wheel and crystal controls!"
    },
    {
        id: 79,
        name: "Volkswagen ID.4",
        icon: "fas fa-bolt",
        image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=400&h=300&fit=crop",
        category: "electric",
        description: "The ID.4 is VW's electric SUV for the masses. It offers practical EV ownership with German engineering.",
        fact: "The ID.4 was named World Car of the Year in 2021!"
    },
    {
        id: 80,
        name: "Chevrolet Bolt EUV",
        icon: "fas fa-bolt",
        image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop",
        category: "electric",
        description: "The Bolt EUV is an affordable electric crossover with Super Cruise. It makes EV technology accessible to everyone.",
        fact: "The Bolt EUV has Super Cruise hands-free driving on 400,000+ miles of roads!"
    },
    {
        id: 81,
        name: "Polestar 2",
        icon: "fas fa-bolt",
        image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=400&h=300&fit=crop",
        category: "electric",
        description: "The Polestar 2 is Volvo's performance EV brand with Scandinavian minimalism. It challenges Tesla with superior design.",
        fact: "The Polestar 2 uses recycled materials throughout its sustainable interior!"
    },
    {
        id: 82,
        name: "Rivian R1S",
        icon: "fas fa-bolt",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
        category: "electric",
        description: "The R1S is Rivian's electric SUV with three-row seating. It combines family practicality with adventure capability.",
        fact: "The R1S can tow up to 7,700 pounds and has 100+ miles of range while towing!"
    },

    // CLASSIC CARS (16)
    {
        id: 35,
        name: "Ford Mustang 1967",
        icon: "fas fa-car",
        image: "https://images.unsplash.com/photo-1584345604476-8ec5f5c97fc8?w=400&h=300&fit=crop",
        category: "classic",
        description: "The 1967 Mustang is an American icon. Its Fastback design made it famous in movies and car culture.",
        fact: "The Shelby GT500 from 1967 is worth over $200,000 today!"
    },
    {
        id: 36,
        name: "Chevrolet Camaro SS",
        icon: "fas fa-car",
        image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop",
        category: "classic",
        description: "The first-gen Camaro was built to challenge the Mustang. Its muscular styling and V8 power made it legendary.",
        fact: "The 1969 COPO Camaro is one of the rarest with only 69 made!"
    },
    {
        id: 37,
        name: "Volkswagen Beetle",
        icon: "fas fa-car",
        image: "https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=400&h=300&fit=crop",
        category: "classic",
        description: "The Beetle is the most-produced car in history with over 21 million units. Its friendly shape is recognized worldwide.",
        fact: "The original Beetle design remained largely unchanged from 1938 to 2003!"
    },
    {
        id: 38,
        name: "Jaguar E-Type",
        icon: "fas fa-car",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=300&fit=crop",
        category: "classic",
        description: "Enzo Ferrari called the E-Type 'the most beautiful car ever made.' Its long hood and sweeping lines are timeless.",
        fact: "The E-Type could reach 150 mph when launched in 1961!"
    },
    {
        id: 39,
        name: "Porsche 911 Classic",
        icon: "fas fa-car",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=300&fit=crop",
        category: "classic",
        description: "The original 911 established the sports car blueprint. Its air-cooled flat-six and rear-engine layout are iconic.",
        fact: "The 911 has been in continuous production since 1963!"
    },
    {
        id: 40,
        name: "Mercedes 300SL",
        icon: "fas fa-car",
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400&h=300&fit=crop",
        category: "classic",
        description: "The 300SL Gullwing is famous for its upward-opening doors. It was the fastest production car of its era.",
        fact: "Only 1,400 Gullwings were made, making them worth millions today!"
    },
    {
        id: 41,
        name: "Aston Martin DB5",
        icon: "fas fa-car",
        image: "https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=400&h=300&fit=crop",
        category: "classic",
        description: "The DB5 is famous as James Bond's car. Its elegant British styling and performance are legendary.",
        fact: "A DB5 sold at auction for $6.4 million in 2019!"
    },
    {
        id: 42,
        name: "Ferrari 250 GTO",
        icon: "fas fa-car",
        image: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=400&h=300&fit=crop",
        category: "classic",
        description: "The 250 GTO is the most valuable car ever sold. Only 36 were made for homologation in GT racing.",
        fact: "A 250 GTO sold for $70 million, making it the most expensive car ever!"
    },
    {
        id: 83,
        name: "Ford GT40",
        icon: "fas fa-car",
        image: "https://images.unsplash.com/photo-1584345604476-8ec5f5c97fc8?w=400&h=300&fit=crop",
        category: "classic",
        description: "The GT40 was built to beat Ferrari at Le Mans. It succeeded with four consecutive victories from 1966-1969.",
        fact: "The GT40 is the only American car to win Le Mans overall!"
    },
    {
        id: 84,
        name: "Chevrolet Corvette Stingray 1963",
        icon: "fas fa-car",
        image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop",
        category: "classic",
        description: "The split-window Stingray is the most iconic Corvette. Its radical design was years ahead of its time.",
        fact: "Only 10,594 split-window coupes were made in 1963!"
    },
    {
        id: 85,
        name: "Mini Cooper Original",
        icon: "fas fa-car",
        image: "https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=400&h=300&fit=crop",
        category: "classic",
        description: "The original Mini revolutionized small car design. Its transverse engine layout became the standard for front-wheel drive cars.",
        fact: "The Mini was named Car of the Century in 1999!"
    },
    {
        id: 86,
        name: "Porsche 356 Speedster",
        icon: "fas fa-car",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=300&fit=crop",
        category: "classic",
        description: "The 356 was Porsche's first production car. Its lightweight design and nimble handling established the Porsche legacy.",
        fact: "The 356 used many Volkswagen components in its early years!"
    },
    {
        id: 87,
        name: "Dodge Charger 1969",
        icon: "fas fa-car",
        image: "https://images.unsplash.com/photo-1584345604476-8ec5f5c97fc8?w=400&h=300&fit=crop",
        category: "classic",
        description: "The 1969 Charger is muscle car perfection. Its appearance in films made it one of the most recognizable cars ever.",
        fact: "The Charger R/T with the 426 Hemi is worth over $150,000 today!"
    },
    {
        id: 88,
        name: "Shelby Cobra 427",
        icon: "fas fa-car",
        image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop",
        category: "classic",
        description: "The Cobra combined lightweight British chassis with American V8 power. It's the ultimate raw sports car experience.",
        fact: "An original 427 Cobra sold for $13.75 million at auction!"
    },
    {
        id: 89,
        name: "Toyota 2000GT",
        icon: "fas fa-car",
        image: "https://images.unsplash.com/photo-1627008119017-f89d9704a799?w=400&h=300&fit=crop",
        category: "classic",
        description: "The 2000GT is Japan's first supercar with stunning design. Only 351 were made, making it highly collectible.",
        fact: "The 2000GT was featured in the James Bond film 'You Only Live Twice'!"
    },
    {
        id: 90,
        name: "BMW 2002 Turbo",
        icon: "fas fa-car",
        image: "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?w=400&h=300&fit=crop",
        category: "classic",
        description: "The 2002 Turbo was Europe's first turbocharged production car. It established BMW's performance credentials.",
        fact: "Only 1,672 Turbo models were made between 1973-1975!"
    },

    // SUPERCARS (16)
    {
        id: 43,
        name: "Lamborghini Aventador",
        icon: "fas fa-tachometer-alt",
        image: "https://images.unsplash.com/photo-1621135802920-133df287f89c?w=400&h=300&fit=crop",
        category: "supercars",
        description: "The Aventador is Lamborghini's flagship V12 supercar. Its dramatic styling and scissor doors turn heads everywhere.",
        fact: "The Aventador SVJ produces 759 hp and has a top speed of 217 mph!"
    },
    {
        id: 44,
        name: "Ferrari F8 Tributo",
        icon: "fas fa-tachometer-alt",
        image: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=400&h=300&fit=crop",
        category: "supercars",
        description: "The F8 Tributo celebrates Ferrari's V8 engine legacy. It's the most powerful V8 in Ferrari history.",
        fact: "The F8's twin-turbo V8 produces 710 hp and revs to 8,000 rpm!"
    },
    {
        id: 45,
        name: "McLaren 720S",
        icon: "fas fa-tachometer-alt",
        image: "https://images.unsplash.com/photo-1621135802920-133df287f89c?w=400&h=300&fit=crop",
        category: "supercars",
        description: "The 720S is McLaren's lightweight supercar with a carbon fiber monocoque. Its dihedral doors are iconic.",
        fact: "The 720S produces 710 hp and weighs only 2,817 lbs!"
    },
    {
        id: 46,
        name: "Bugatti Chiron",
        icon: "fas fa-tachometer-alt",
        image: "https://images.unsplash.com/photo-1600712242805-5f78671b24da?w=400&h=300&fit=crop",
        category: "supercars",
        description: "The Chiron is the pinnacle of automotive engineering. Its quad-turbo W16 engine produces unimaginable power.",
        fact: "The Chiron Super Sport reaches 273 mph and costs $3.9 million!"
    },
    {
        id: 47,
        name: "Koenigsegg Jesko",
        icon: "fas fa-tachometer-alt",
        image: "https://images.unsplash.com/photo-1621135802920-133df287f89c?w=400&h=300&fit=crop",
        category: "supercars",
        description: "The Jesko is Koenigsegg's megacar with a revolutionary transmission. It targets 300+ mph speeds.",
        fact: "The Jesko Absolut has a theoretical top speed of 330 mph!"
    },
    {
        id: 48,
        name: "Pagani Huayra",
        icon: "fas fa-tachometer-alt",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=300&fit=crop",
        category: "supercars",
        description: "The Huayra is a work of automotive art. Its active aerodynamics and twin-turbo V12 are breathtaking.",
        fact: "Each Huayra takes 4,500 hours to hand-build in Italy!"
    },
    {
        id: 49,
        name: "Ferrari LaFerrari",
        icon: "fas fa-tachometer-alt",
        image: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=400&h=300&fit=crop",
        category: "supercars",
        description: "LaFerrari is Ferrari's hybrid hypercar. It combines a V12 with electric motors for 950 hp.",
        fact: "Only 499 LaFerraris were made and all were sold before announcement!"
    },
    {
        id: 50,
        name: "Lamborghini Revuelto",
        icon: "fas fa-tachometer-alt",
        image: "https://images.unsplash.com/photo-1621135802920-133df287f89c?w=400&h=300&fit=crop",
        category: "supercars",
        description: "The Revuelto is Lamborghini's new flagship hybrid V12. It replaces the Aventador with electrified fury.",
        fact: "The Revuelto produces 1,001 hp from its V12 and three electric motors!"
    },
    {
        id: 91,
        name: "McLaren P1",
        icon: "fas fa-tachometer-alt",
        image: "https://images.unsplash.com/photo-1621135802920-133df287f89c?w=400&h=300&fit=crop",
        category: "supercars",
        description: "The P1 is McLaren's hybrid hypercar that redefined performance. Its Formula 1 technology delivers insane acceleration.",
        fact: "The P1 produces 903 hp and can drive on electric power alone!"
    },
    {
        id: 92,
        name: "Porsche 918 Spyder",
        icon: "fas fa-tachometer-alt",
        image: "https://images.unsplash.com/photo-1614162118141-33f1e3d0ff8e?w=400&h=300&fit=crop",
        category: "supercars",
        description: "The 918 is Porsche's hybrid hypercar with plug-in capability. It combines efficiency with mind-bending performance.",
        fact: "The 918 set the Nürburgring lap record at 6:57 when it launched!"
    },
    {
        id: 93,
        name: "Aston Martin Valkyrie",
        icon: "fas fa-tachometer-alt",
        image: "https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=400&h=300&fit=crop",
        category: "supercars",
        description: "The Valkyrie is a road-legal Formula 1 car with Cosworth V12. It's the most extreme road car ever conceived.",
        fact: "The Valkyrie's V12 revs to 11,100 rpm and produces 1,139 hp!"
    },
    {
        id: 94,
        name: "Mercedes-AMG One",
        icon: "fas fa-tachometer-alt",
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400&h=300&fit=crop",
        category: "supercars",
        description: "The AMG One has an actual Formula 1 engine in a road car. It's the closest you can get to driving an F1 car.",
        fact: "The AMG One's 1.6L V6 turbo hybrid comes directly from Lewis Hamilton's car!"
    },
    {
        id: 95,
        name: "Gordon Murray T.50",
        icon: "fas fa-tachometer-alt",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=300&fit=crop",
        category: "supercars",
        description: "The T.50 is the spiritual successor to the McLaren F1 with a central driving position. Its Cosworth V12 is the star.",
        fact: "The T.50 has a giant fan on the back for ground effect downforce!"
    },
    {
        id: 96,
        name: "Hennessey Venom F5",
        icon: "fas fa-tachometer-alt",
        image: "https://images.unsplash.com/photo-1621135802920-133df287f89c?w=400&h=300&fit=crop",
        category: "supercars",
        description: "The Venom F5 targets 300+ mph with American engineering. Its twin-turbo V6 produces unprecedented power.",
        fact: "The Venom F5 produces 1,817 hp and weighs only 2,950 lbs!"
    },
    {
        id: 97,
        name: "SSC Tuatara",
        icon: "fas fa-tachometer-alt",
        image: "https://images.unsplash.com/photo-1621135802920-133df287f89c?w=400&h=300&fit=crop",
        category: "supercars",
        description: "The Tuatara is an American hypercar built for speed records. Its aerodynamic design cuts through air with minimal resistance.",
        fact: "The Tuatara reached 282.9 mph in official testing!"
    },
    {
        id: 98,
        name: "Ferrari SF90 Stradale",
        icon: "fas fa-tachometer-alt",
        image: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=400&h=300&fit=crop",
        category: "supercars",
        description: "The SF90 is Ferrari's most powerful road car with plug-in hybrid technology. It delivers 1,000 hp with AWD traction.",
        fact: "The SF90 can drive 16 miles on electric power alone!"
    },
    {
        id: 99,
        name: "Lotus Evija",
        icon: "fas fa-tachometer-alt",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=300&fit=crop",
        category: "supercars",
        description: "The Evija is Lotus's electric hypercar with 2,000 hp. It's the most powerful production car ever made.",
        fact: "The Evija produces 2,011 hp from four electric motors!"
    },
    {
        id: 100,
        name: "Rimac Nevera",
        icon: "fas fa-tachometer-alt",
        image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=400&h=300&fit=crop",
        category: "supercars",
        description: "The Nevera is a Croatian electric hypercar that shatters records. Its acceleration defies human comprehension.",
        fact: "The Nevera does 0-60 mph in 1.81 seconds and holds 23 speed records!"
    }
];

// ===== MOBILE NAVIGATION TOGGLE =====
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ===== SMOOTH SCROLLING =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===== NAVBAR BACKGROUND ON SCROLL =====
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.background = 'var(--white)';
        navbar.style.backdropFilter = 'none';
    }
});

// ===== RENDER CARS =====
const carsGrid = document.getElementById('carsGrid');
const noResults = document.getElementById('noResults');

function renderCars(cars) {
    carsGrid.innerHTML = '';

    if (cars.length === 0) {
        noResults.style.display = 'block';
        return;
    }

    noResults.style.display = 'none';

    cars.forEach((car, index) => {
        const card = document.createElement('div');
        card.className = 'car-card fade-in';
        card.dataset.category = car.category;
        card.style.animationDelay = `${index * 0.05}s`;

        card.innerHTML = `
            <img src="${car.image}" alt="${car.name}" class="car-image" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
            <i class="${car.icon} car-icon" style="display:none"></i>
            <h3 class="car-name">${car.name}</h3>
            <span class="car-category">${car.category}</span>
            <p class="car-description">${car.description}</p>
            <div class="car-fact">
                <strong><i class="fas fa-info-circle"></i> Fun Fact:</strong> ${car.fact}
            </div>
        `;

        carsGrid.appendChild(card);
    });

    // Trigger fade-in animation
    setTimeout(() => {
        document.querySelectorAll('.fade-in').forEach(card => {
            card.classList.add('visible');
        });
    }, 100);
}

// Initial render
renderCars(carsData);

// ===== COUNTER ANIMATION =====
function animateCounters() {
    const counters = document.querySelectorAll('.counter-number');

    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };

        updateCounter();
    });
}

// ===== SEARCH FUNCTIONALITY =====
const searchInput = document.getElementById('searchInput');

searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const activeCategory = document.querySelector('.filter-btn.active').dataset.category;

    let filteredCars = carsData;

    if (activeCategory !== 'all') {
        filteredCars = filteredCars.filter(car => car.category === activeCategory);
    }

    if (searchTerm) {
        filteredCars = filteredCars.filter(car =>
            car.name.toLowerCase().includes(searchTerm) ||
            car.description.toLowerCase().includes(searchTerm) ||
            car.category.toLowerCase().includes(searchTerm)
        );
    }

    renderCars(filteredCars);
});

// ===== FILTER FUNCTIONALITY =====
const filterButtons = document.querySelectorAll('.filter-btn');

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active state
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const category = btn.dataset.category;
        const searchTerm = searchInput.value.toLowerCase();

        let filteredCars = carsData;

        if (category !== 'all') {
            filteredCars = filteredCars.filter(car => car.category === category);
        }

        if (searchTerm) {
            filteredCars = filteredCars.filter(car =>
                car.name.toLowerCase().includes(searchTerm) ||
                car.description.toLowerCase().includes(searchTerm) ||
                car.category.toLowerCase().includes(searchTerm)
            );
        }

        renderCars(filteredCars);
    });
});

// ===== CATEGORY CARD CLICK =====
document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
        const category = card.dataset.category;

        // Update filter buttons
        filterButtons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.category === category) {
                btn.classList.add('active');
            }
        });

        // Filter and render
        const filteredCars = carsData.filter(car => car.category === category);
        renderCars(filteredCars);

        // Scroll to cars section
        const carsSection = document.getElementById('cars');
        const offsetTop = carsSection.offsetTop - 70;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    });
});

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// ===== INITIALIZE COUNTER ANIMATION ON LOAD =====
window.addEventListener('load', () => {
    animateCounters();
});

// ===== REFRESH OBSERVER AFTER DYNAMIC CONTENT =====
setTimeout(() => {
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
}, 200);
