<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use App\Models\ProductOption;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    private array $sauces = [
        ['fr' => 'Sauce Maison', 'ar' => 'صلصة البيت', 'en' => 'House Sauce'],
        ['fr' => 'Harissa', 'ar' => 'هريسة', 'en' => 'Harissa'],
        ['fr' => 'Blanche', 'ar' => 'صلصة بيضاء', 'en' => 'White Sauce'],
        ['fr' => 'Algérienne', 'ar' => 'صلصة جزائرية', 'en' => 'Algerian Sauce'],
        ['fr' => 'Fromagère', 'ar' => 'صلصة الجبنة', 'en' => 'Cheese Sauce'],
        ['fr' => 'Samouraï', 'ar' => 'صلصة ساموراي', 'en' => 'Samurai Sauce'],
    ];

    public function run(): void
    {
        $bocadillos = Category::where('slug', 'bocadillos')->firstOrFail();
        $accompagnements = Category::where('slug', 'accompagnements')->firstOrFail();
        $boissons = Category::where('slug', 'boissons')->firstOrFail();
        $enfants = Category::where('slug', 'menu-enfants')->firstOrFail();
        $desserts = Category::where('slug', 'desserts')->firstOrFail();

        // ---- Bocadillos (each gets required Sauce option + optional cheese supplement) ----
        $this->makeProduct($bocadillos, [
            'slug' => 'bocadillo-classique',
            'price' => 28,
            'is_featured' => true,
            'sort_order' => 1,
            'image_url' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuA46bcuYWvV7uPvp7BXdg8R0xdudEmu1jrDaZofENuqcJw392JKJWZDERYVOTzpRLLBD3yvSdRdnOVWesEBxz-N1FOKlCeIbcgtsE4xsetcasw7lTPpezVj5aI-Efd-UevYwRssHkpnEpUnDm01CHqszaxXgXhiOkvhG4JoM52_5FvZUwRjjFBuV3T0KWzNdyvFCpvd65qZO-hrnJ6u4oIEwXI6M8mdJchc-UFvOpmWamtc-wmZK4tRPQ',
            'name' => ['fr' => 'Bocadillo Classique', 'ar' => 'بوكاديو كلاسيك', 'en' => 'Classic Bocadillo'],
            'description' => [
                'fr' => "Thon, œuf dur, olives, tomate fraîche et harissa, servis dans un pain chaud et croustillant.",
                'ar' => 'تونة، بيض مسلوق، زيتون، طماطم طازجة وهريسة، تُقدَّم في خبز ساخن ومقرمش.',
                'en' => 'Tuna, hard-boiled egg, olives, fresh tomato and harissa, served in warm crusty bread.',
            ],
            'ingredients' => [
                'fr' => 'Thon, œuf dur, olives, tomate, harissa, pain frais',
                'ar' => 'تونة، بيض مسلوق، زيتون، طماطم، هريسة، خبز طازج',
                'en' => 'Tuna, hard-boiled egg, olives, tomato, harissa, fresh bread',
            ],
        ], sauce: true, cheese: true);

        $this->makeProduct($bocadillos, [
            'slug' => 'bocadillo-poulet-grille',
            'price' => 32,
            'is_featured' => true,
            'sort_order' => 2,
            'image_url' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuCnlcnGeW8vJxlOdejKnf6bd4Qw8eulnkXaf01On6HTqwOyIQEtmMpkJr59apS6zqsjzIhQnQAaNUGu-iwZtiVs1R-RVkweWpYQe1W6cd7kOZJdZcat9eV84neOi-GIwLSilivVVisi5KC8LkK0qxurRUA8W7ERy07pQ_9e7_ZFx3QWxPSomXqUnq42TBBmMS2VflgLNy8OD_rJ_PJi4HEJ_Kv9e50y4Ta2wgjKAkcaMNh-1g1halL6hQ',
            'name' => ['fr' => 'Bocadillo Poulet Grillé', 'ar' => 'بوكاديو الدجاج المشوي', 'en' => 'Grilled Chicken Bocadillo'],
            'description' => [
                'fr' => 'Filet de poulet mariné aux épices, grillé à la perfection, salade croquante et sauce secrète.',
                'ar' => 'شرائح دجاج متبلة بالتوابل، مشوية بإتقان، مع خضار طازجة وصلصة سرية.',
                'en' => 'Chicken fillet marinated in spices, perfectly grilled, crunchy salad and secret sauce.',
            ],
            'ingredients' => [
                'fr' => 'Poulet mariné grillé, crudités, sauce maison',
                'ar' => 'دجاج متبل مشوي، خضروات طازجة، صلصة البيت',
                'en' => 'Marinated grilled chicken, fresh veggies, house sauce',
            ],
        ], sauce: true, cheese: true);

        $this->makeProduct($bocadillos, [
            'slug' => 'bocadillo-mixte-viande',
            'price' => 35,
            'is_featured' => true,
            'sort_order' => 3,
            'image_url' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuB_wGfC8u1Bzld0CToVpzfDo7eq_VsmLeyFqanF9Lq9IqerRdCqoi6RvlJ0PEkDzOugbkjCo6Js8AsrVSvMbKkaWk4iCLc5SAUrml0MQ3RdS2VfpUgaGDRpAtu8ppbIhmA8Bqxq_96TfiIf59kW9WxzNH2-1c6CUMbvR9NOByChBNhSwrJTh2v9flaVTES_jEWKpYGjQfmPQU1CHggG5Y1qWbvfsc0Y41lzJ_rQ-WC4cvUhn9zJs81PDg',
            'name' => ['fr' => 'Bocadillo Mixte Viande', 'ar' => 'بوكاديو اللحم المشكل', 'en' => 'Mixed Meat Bocadillo'],
            'description' => [
                'fr' => "Généreux mélange de viande hachée et de merguez, relevé d'épices marocaines.",
                'ar' => 'مزيج سخي من اللحم المفروم والمرقاز، منكّه بالتوابل المغربية.',
                'en' => 'Generous mix of ground beef and merguez sausage, seasoned with Moroccan spices.',
            ],
            'ingredients' => [
                'fr' => 'Viande hachée, merguez, poivrons, oignons',
                'ar' => 'لحم مفروم، مرقاز، فلفل، بصل',
                'en' => 'Ground beef, merguez sausage, peppers, onions',
            ],
        ], sauce: true, cheese: true);

        $this->makeProduct($bocadillos, [
            'slug' => 'bocadillo-kefta',
            'price' => 32,
            'sort_order' => 4,
            'image_url' => 'https://images.unsplash.com/photo-1529042410759-befb1204b468?w=800&q=80',
            'name' => ['fr' => 'Bocadillo Kefta', 'ar' => 'بوكاديو الكفتة', 'en' => 'Kefta Bocadillo'],
            'description' => [
                'fr' => 'Kefta maison grillée, oignons, persil frais et sauce maison.',
                'ar' => 'كفتة منزلية مشوية، بصل، بقدونس طازج وصلصة البيت.',
                'en' => 'Home-made grilled kefta, onions, fresh parsley and house sauce.',
            ],
            'ingredients' => [
                'fr' => 'Kefta maison, oignons, persil, sauce maison',
                'ar' => 'كفتة منزلية، بصل، بقدونس، صلصة البيت',
                'en' => 'Homemade kefta, onions, parsley, house sauce',
            ],
        ], sauce: true, cheese: true);

        $this->makeProduct($bocadillos, [
            'slug' => 'bocadillo-thon-epice',
            'price' => 30,
            'sort_order' => 5,
            'image_url' => 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=800&q=80',
            'name' => ['fr' => 'Bocadillo Thon Épicé', 'ar' => 'بوكاديو التونة الحارة', 'en' => 'Spicy Tuna Bocadillo'],
            'description' => [
                'fr' => 'Thon relevé, cornichons croquants, poivrons et harissa maison.',
                'ar' => 'تونة منكّهة، مخلل خيار مقرمش، فلفل وهريسة منزلية.',
                'en' => 'Zesty tuna, crunchy pickles, peppers and home-made harissa.',
            ],
            'ingredients' => [
                'fr' => 'Thon, cornichons, poivrons, harissa',
                'ar' => 'تونة، مخلل خيار، فلفل، هريسة',
                'en' => 'Tuna, pickles, peppers, harissa',
            ],
        ], sauce: true, cheese: true);

        $this->makeProduct($bocadillos, [
            'slug' => 'bocadillo-vegetarien',
            'price' => 28,
            'sort_order' => 6,
            'image_url' => 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800&q=80',
            'name' => ['fr' => 'Bocadillo Végétarien', 'ar' => 'بوكاديو نباتي', 'en' => 'Vegetarian Bocadillo'],
            'description' => [
                'fr' => 'Légumes grillés de saison, olives et sauce maison onctueuse.',
                'ar' => 'خضروات موسمية مشوية، زيتون وصلصة البيت الكريمية.',
                'en' => 'Seasonal grilled vegetables, olives and creamy house sauce.',
            ],
            'ingredients' => [
                'fr' => 'Légumes grillés, olives, sauce maison',
                'ar' => 'خضروات مشوية، زيتون، صلصة البيت',
                'en' => 'Grilled vegetables, olives, house sauce',
            ],
        ], sauce: true, cheese: true);

        // ---- Accompagnements ----
        $frites = $this->makeProduct($accompagnements, [
            'slug' => 'frites-maison',
            'price' => 15,
            'sort_order' => 1,
            'image_url' => 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800&q=80',
            'name' => ['fr' => 'Frites Maison', 'ar' => 'البطاطس المقلية المنزلية', 'en' => 'Homemade Fries'],
            'description' => [
                'fr' => 'Frites fraîches coupées et cuites maison, dorées et croustillantes.',
                'ar' => 'بطاطس طازجة مقطعة ومقلية منزلياً، ذهبية ومقرمشة.',
                'en' => 'Fresh hand-cut fries, home-fried golden and crispy.',
            ],
            'ingredients' => [
                'fr' => 'Pommes de terre fraîches, huile végétale, sel',
                'ar' => 'بطاطس طازجة، زيت نباتي، ملح',
                'en' => 'Fresh potatoes, vegetable oil, salt',
            ],
        ]);

        $nuggets = $this->makeProduct($accompagnements, [
            'slug' => 'nuggets-6pc',
            'price' => 20,
            'sort_order' => 2,
            'image_url' => 'https://images.unsplash.com/photo-1562967914-608f82629710?w=800&q=80',
            'name' => ['fr' => 'Nuggets (6 pièces)', 'ar' => 'ناغتس (6 قطع)', 'en' => 'Nuggets (6 pieces)'],
            'description' => [
                'fr' => 'Nuggets de poulet panés et croustillants, servis avec sauce au choix.',
                'ar' => 'ناغتس دجاج مقرمشة مغطاة بالبقسماط، تُقدَّم مع صلصة حسب الاختيار.',
                'en' => 'Crispy breaded chicken nuggets, served with a sauce of your choice.',
            ],
            'ingredients' => [
                'fr' => 'Poulet, panure croustillante',
                'ar' => 'دجاج، طبقة بقسماط مقرمشة',
                'en' => 'Chicken, crispy breading',
            ],
        ]);

        // Homepage-specialty combo: "Frites & Nuggets" (kept to match the marketing homepage design)
        $this->makeProduct($accompagnements, [
            'slug' => 'frites-et-nuggets',
            'price' => 30,
            'is_featured' => true,
            'sort_order' => 3,
            'image_url' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuDB63utiGnhSmCiXmjxODQ5TqLBx1FwNE-5yxcbcRw2cxP_wMZiNPc2w7QIDMGNy0Q7i-8fddPZ4LJafYKGpffOMOXE0bTiz6_dVxaPjgcsl3-UlbHAaGbPN1_QHoY88_WArkFccdWJCBVlfthdiwvSnnJmzLA_UXZGe7jbE6ca4xyHnTzuf0KS6o-kN-S6xXOnWVV3R2GhH2aGa7g0eTNWC0XWMBZrRjb8Oa0agdrJX2oAuWrNSY9b0g',
            'name' => ['fr' => 'Frites & Nuggets', 'ar' => 'بطاطس وناغتس', 'en' => 'Fries & Nuggets'],
            'description' => [
                'fr' => 'Portion généreuse de frites dorées et nuggets de poulet croustillants. Le complément idéal.',
                'ar' => 'حصة سخية من البطاطس الذهبية وناغتس الدجاج المقرمش. المرافقة المثالية.',
                'en' => 'Generous portion of golden fries and crispy chicken nuggets. The perfect side.',
            ],
            'ingredients' => [
                'fr' => 'Frites maison, nuggets de poulet (6 pièces)',
                'ar' => 'بطاطس منزلية، ناغتس دجاج (6 قطع)',
                'en' => 'Homemade fries, chicken nuggets (6 pieces)',
            ],
        ]);

        $this->makeProduct($accompagnements, [
            'slug' => 'onion-rings',
            'price' => 15,
            'sort_order' => 4,
            'image_url' => 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=800&q=80',
            'name' => ['fr' => 'Onion Rings', 'ar' => 'حلقات البصل', 'en' => 'Onion Rings'],
            'description' => [
                'fr' => 'Rondelles d\'oignon panées et frites, croustillantes à souhait.',
                'ar' => 'حلقات بصل مغطاة بالبقسماط ومقلية، مقرمشة كما تشتهي.',
                'en' => 'Breaded and fried onion rings, as crispy as you like.',
            ],
            'ingredients' => [
                'fr' => 'Oignons, panure croustillante',
                'ar' => 'بصل، طبقة بقسماط مقرمشة',
                'en' => 'Onions, crispy breading',
            ],
        ]);

        $this->makeProduct($accompagnements, [
            'slug' => 'salade-fraiche',
            'price' => 18,
            'is_featured' => true,
            'sort_order' => 5,
            'image_url' => 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80',
            'name' => ['fr' => 'Salade Fraîche', 'ar' => 'سلطة طازجة', 'en' => 'Fresh Salad'],
            'description' => [
                'fr' => 'Légumes frais croquants, maïs doux, thon et olives.',
                'ar' => 'خضروات طازجة مقرمشة، ذرة حلوة، تونة وزيتون.',
                'en' => 'Crisp fresh vegetables, sweet corn, tuna and olives.',
            ],
            'ingredients' => [
                'fr' => 'Légumes frais, maïs, thon, olives',
                'ar' => 'خضروات طازجة، ذرة، تونة، زيتون',
                'en' => 'Fresh vegetables, corn, tuna, olives',
            ],
        ]);

        $this->makeProduct($accompagnements, [
            'slug' => 'salade-cesar',
            'price' => 20,
            'sort_order' => 6,
            'image_url' => 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=800&q=80',
            'name' => ['fr' => 'Salade César', 'ar' => 'سلطة سيزر', 'en' => 'Caesar Salad'],
            'description' => [
                'fr' => 'Poulet grillé, laitue romaine, croûtons et parmesan, sauce César maison.',
                'ar' => 'دجاج مشوي، خس روماني، خبز محمص وجبن البارميزان، صلصة سيزر منزلية.',
                'en' => 'Grilled chicken, romaine lettuce, croutons and parmesan, homemade Caesar dressing.',
            ],
            'ingredients' => [
                'fr' => 'Poulet grillé, laitue, croûtons, parmesan, sauce César',
                'ar' => 'دجاج مشوي، خس، خبز محمص، بارميزان، صلصة سيزر',
                'en' => 'Grilled chicken, lettuce, croutons, parmesan, Caesar dressing',
            ],
        ]);

        // ---- Boissons ----
        $sodas = [
            ['slug' => 'coca-cola', 'name' => ['fr' => 'Coca-Cola', 'ar' => 'كوكا كولا', 'en' => 'Coca-Cola']],
            ['slug' => 'coca-zero', 'name' => ['fr' => 'Coca Zéro', 'ar' => 'كوكا زيرو', 'en' => 'Coca-Cola Zero']],
            ['slug' => 'sprite', 'name' => ['fr' => 'Sprite', 'ar' => 'سبرايت', 'en' => 'Sprite']],
            ['slug' => 'fanta', 'name' => ['fr' => 'Fanta', 'ar' => 'فانتا', 'en' => 'Fanta']],
        ];
        foreach ($sodas as $i => $s) {
            $this->makeProduct($boissons, [
                'slug' => $s['slug'],
                'price' => 10,
                'sort_order' => $i + 1,
                'image_url' => 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=800&q=80',
                'name' => $s['name'],
                'description' => [
                    'fr' => 'Boisson gazeuse fraîche, 33cl.',
                    'ar' => 'مشروب غازي منعش، 33 سل.',
                    'en' => 'Refreshing soft drink, 33cl.',
                ],
                'ingredients' => [
                    'fr' => 'Boisson gazeuse (33cl)',
                    'ar' => 'مشروب غازي (33 سل)',
                    'en' => 'Soft drink (33cl)',
                ],
            ]);
        }

        $this->makeProduct($boissons, [
            'slug' => 'eau-minerale',
            'price' => 6,
            'sort_order' => 5,
            'image_url' => 'https://images.unsplash.com/photo-1560023907-5f339617ea30?w=800&q=80',
            'name' => ['fr' => 'Eau Minérale', 'ar' => 'ماء معدني', 'en' => 'Mineral Water'],
            'description' => [
                'fr' => 'Eau minérale naturelle, 50cl.',
                'ar' => 'ماء معدني طبيعي، 50 سل.',
                'en' => 'Natural mineral water, 50cl.',
            ],
            'ingredients' => [
                'fr' => 'Eau minérale (50cl)',
                'ar' => 'ماء معدني (50 سل)',
                'en' => 'Mineral water (50cl)',
            ],
        ]);

        // Homepage-specialty: "Jus Frais" with a flavour choice
        $jusFrais = $this->makeProduct($boissons, [
            'slug' => 'jus-frais',
            'price' => 20,
            'is_featured' => true,
            'sort_order' => 6,
            'image_url' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuBa_BgMf03iHJU3ktr6jwjHwx-gAIpqCFCgoRhoqGKe5OR1uugDXoobDqfntymMjLeZ4xJlS0C-2pPjsta-ALswcyUuwks-ih619tjj3VDd63auQLSmjJnKH0p-epw4lxLyZpqx0PTpdT1fuMG_5S73sfG890J-yQWpt_MstO2OfxVtPYeUQu2Pdje3cTT-iswFsw5pzSGrHfoUPlusJDSVZuidTvGXjiQp6q7FdNYQm5zf1_ZipbnxBA',
            'name' => ['fr' => 'Jus Frais', 'ar' => 'عصير طازج', 'en' => 'Fresh Juice'],
            'description' => [
                'fr' => 'Orange pressée, avocat au lait ou mixte, préparé minute pour vous.',
                'ar' => 'برتقال معصور، أفوكادو بالحليب أو مزيج، يُحضَّر لحظياً لأجلك.',
                'en' => 'Fresh-pressed orange, avocado milkshake or mixed, made to order.',
            ],
            'ingredients' => [
                'fr' => 'Orange, avocat, lait (selon le parfum choisi)',
                'ar' => 'برتقال، أفوكادو، حليب (حسب النكهة المختارة)',
                'en' => 'Orange, avocado, milk (depending on chosen flavour)',
            ],
        ]);
        $this->addOptionGroup($jusFrais, 'Parfum', 'Flavour', 'النكهة', true, false, [
            ['fr' => 'Orange', 'ar' => 'برتقال', 'en' => 'Orange'],
            ['fr' => 'Avocat', 'ar' => 'أفوكادو', 'en' => 'Avocado'],
            ['fr' => 'Mixte', 'ar' => 'مزيج', 'en' => 'Mixed'],
        ]);

        // ---- Menu Enfants ----
        $mini = $this->makeProduct($enfants, [
            'slug' => 'mini-bocadillo',
            'price' => 35,
            'sort_order' => 1,
            'image_url' => 'https://images.unsplash.com/photo-1553909489-cd47e0907980?w=800&q=80',
            'name' => ['fr' => 'Mini Bocadillo', 'ar' => 'ميني بوكاديو', 'en' => 'Mini Bocadillo'],
            'description' => [
                'fr' => 'Mini bocadillo (au choix : thon ou poulet) accompagné de frites et d\'une boisson.',
                'ar' => 'ميني بوكاديو (حسب الاختيار: تونة أو دجاج) مع بطاطس ومشروب.',
                'en' => 'Mini bocadillo (choice of tuna or chicken) with fries and a drink.',
            ],
            'ingredients' => [
                'fr' => 'Bocadillo miniature, frites, boisson au choix',
                'ar' => 'بوكاديو صغير، بطاطس، مشروب حسب الاختيار',
                'en' => 'Mini bocadillo, fries, drink of choice',
            ],
        ]);
        $this->addOptionGroup($mini, 'Choix', 'Choice', 'الاختيار', true, false, [
            ['fr' => 'Thon', 'ar' => 'تونة', 'en' => 'Tuna'],
            ['fr' => 'Poulet', 'ar' => 'دجاج', 'en' => 'Chicken'],
        ]);

        $this->makeProduct($enfants, [
            'slug' => 'nuggets-kids',
            'price' => 35,
            'sort_order' => 2,
            'image_url' => 'https://images.unsplash.com/photo-1562967916-eb82221dfb92?w=800&q=80',
            'name' => ['fr' => 'Nuggets Kids', 'ar' => 'ناغتس للأطفال', 'en' => 'Kids Nuggets'],
            'description' => [
                'fr' => '6 nuggets de poulet, frites et une boisson. Un repas gourmand pour les petits.',
                'ar' => '6 قطع ناغتس دجاج، بطاطس ومشروب. وجبة شهية للصغار.',
                'en' => '6 chicken nuggets, fries and a drink. A tasty meal for little ones.',
            ],
            'ingredients' => [
                'fr' => 'Nuggets de poulet (6 pièces), frites, boisson',
                'ar' => 'ناغتس دجاج (6 قطع)، بطاطس، مشروب',
                'en' => 'Chicken nuggets (6 pieces), fries, drink',
            ],
        ]);

        // ---- Desserts ----
        $this->makeProduct($desserts, [
            'slug' => 'tiramisu',
            'price' => 20,
            'sort_order' => 1,
            'image_url' => 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&q=80',
            'name' => ['fr' => 'Tiramisu', 'ar' => 'تيراميسو', 'en' => 'Tiramisu'],
            'description' => [
                'fr' => 'Tiramisu fait maison, mascarpone onctueux et café corsé.',
                'ar' => 'تيراميسو منزلي، جبن الماسكاربوني الكريمي وقهوة قوية.',
                'en' => 'Homemade tiramisu, creamy mascarpone and strong coffee.',
            ],
            'ingredients' => [
                'fr' => 'Mascarpone, café, biscuits, cacao',
                'ar' => 'ماسكاربوني، قهوة، بسكويت، كاكاو',
                'en' => 'Mascarpone, coffee, sponge biscuits, cocoa',
            ],
        ]);

        $this->makeProduct($desserts, [
            'slug' => 'mousse-chocolat',
            'price' => 18,
            'sort_order' => 2,
            'image_url' => 'https://images.unsplash.com/photo-1541599468348-e96984315921?w=800&q=80',
            'name' => ['fr' => 'Mousse au Chocolat', 'ar' => 'موس الشوكولاتة', 'en' => 'Chocolate Mousse'],
            'description' => [
                'fr' => 'Mousse au chocolat noir, légère et onctueuse.',
                'ar' => 'موس الشوكولاتة الداكنة، خفيفة وكريمية.',
                'en' => 'Dark chocolate mousse, light and creamy.',
            ],
            'ingredients' => [
                'fr' => 'Chocolat noir, œufs, crème',
                'ar' => 'شوكولاتة داكنة، بيض، كريمة',
                'en' => 'Dark chocolate, eggs, cream',
            ],
        ]);

        $this->makeProduct($desserts, [
            'slug' => 'cheesecake',
            'price' => 20,
            'sort_order' => 3,
            'image_url' => 'https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=800&q=80',
            'name' => ['fr' => 'Cheesecake', 'ar' => 'تشيز كيك', 'en' => 'Cheesecake'],
            'description' => [
                'fr' => 'Cheesecake crémeux sur base biscuitée, coulis de fruits rouges.',
                'ar' => 'تشيز كيك كريمي على قاعدة بسكويت، مع صلصة الفواكه الحمراء.',
                'en' => 'Creamy cheesecake on a biscuit base, red berry coulis.',
            ],
            'ingredients' => [
                'fr' => 'Fromage frais, biscuits, fruits rouges',
                'ar' => 'جبن طازج، بسكويت، فواكه حمراء',
                'en' => 'Cream cheese, biscuits, red berries',
            ],
        ]);
    }

    private function makeProduct(Category $category, array $data, bool $sauce = false, bool $cheese = false): Product
    {
        $product = Product::firstOrNew(['slug' => $data['slug']]);
        $product->category_id = $category->id;
        $product->price = $data['price'];
        // Remote placeholder image URL (HasImageUrl trait passes absolute URLs through as-is).
        $product->image = $data['image_url'] ?? null;
        $product->is_available = true;
        $product->is_featured = $data['is_featured'] ?? false;
        $product->sort_order = $data['sort_order'] ?? 0;

        $product->setTranslations('name', $data['name']);
        $product->setTranslations('description', $data['description'] ?? []);
        $product->setTranslations('ingredients', $data['ingredients'] ?? []);
        $product->save();

        if ($sauce) {
            $this->addOptionGroup($product, 'Sauce', 'Sauce', 'الصلصة', true, false, $this->sauces);
        }

        if ($cheese) {
            $this->addOptionGroup($product, 'Suppléments', 'Extras', 'إضافات', false, true, [
                ['fr' => 'Supplément fromage', 'ar' => 'إضافة جبنة', 'en' => 'Extra cheese'],
            ], priceDelta: 5);
        }

        return $product->fresh();
    }

    private function addOptionGroup(
        Product $product,
        string $nameFr,
        string $nameEn,
        string $nameAr,
        bool $required,
        bool $multi,
        array $values,
        float $priceDelta = 0
    ): ProductOption {
        $option = new ProductOption([
            'product_id' => $product->id,
            'type' => $multi ? 'multi' : 'single',
            'is_required' => $required,
            'sort_order' => 0,
        ]);
        $option->setTranslations('name', ['fr' => $nameFr, 'ar' => $nameAr, 'en' => $nameEn]);
        $option->save();

        foreach ($values as $i => $label) {
            $value = new \App\Models\OptionValue([
                'product_option_id' => $option->id,
                'price_delta' => $priceDelta,
                'sort_order' => $i,
            ]);
            $value->setTranslations('label', $label);
            $value->save();
        }

        return $option;
    }
}
