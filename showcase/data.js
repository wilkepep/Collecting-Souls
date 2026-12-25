/* Members and businesses as listed on members.html. To fix a description, edit it here.
   tags drive the "Who can help me?" search. sure:false = worked out from the business name only. */
(function () {
  function b(name, what, tags, url, sure) {
    return { name: name, what: what, tags: tags.split(' '), url: url || '', sure: sure !== false };
  }
  window.MEMBERS = [
    { id: 'vivian', name: 'Vivian Doctora', role: 'Founder, President', biz: [
      b('Bao Destination', 'Steamed bao buns, pickup and delivery', 'food catering restaurant', 'https://bao-destination.square.site/'),
      b('Beyond Social', 'Immersive cooking classes', 'cooking classes events teambuilding food', 'https://www.facebook.com/BeyondSocialBlono/'),
      b('Kobe Revolving Sushi', 'Revolving sushi bar (co-owner)', 'restaurant food dinner', 'https://www.koberevolving.com/'),
      b('Life as Bao', 'Author of the book', 'writing author book', 'https://www.amazon.com/Life-As-BAO-Vivian-Doctora/dp/B0BXN93LLN') ] },
    { id: 'dillon', name: 'Dillon Elliott', role: 'Founding Member, Vice President', biz: [
      b('Fly Square Media', 'Commercial video, wedding films, marketing', 'video marketing wedding advertising content', 'https://www.flysquaremedia.com/'),
      b('Shine 309', 'Created by Dillon', 'media', 'https://www.flysquaremedia.com/shine309') ] },
    { id: 'amanda', name: 'Amanda Jones', role: 'Founding Member, Communications', biz: [
      b('OMNIA LLC', 'Marketing firm', 'marketing advertising brand logo', 'https://www.partnerwithomnia.com'),
      b('Eat Local', 'Guide to local restaurants and food businesses', 'restaurant food promotion', 'https://www.eatlocalbn.com') ] },
    { id: 'elliott', name: 'Elliott Notrica', role: 'Founding Member, Treasurer', biz: [
      b('Symbio Bioculinary', 'Turns food waste into new food products', 'food science waste manufacturing product', 'https://symbiobc.com/') ] },
    { id: 'brian', name: 'Brian Plath', role: 'Founding Member, Events', biz: [
      b('Wayfinder', 'Consulting and coaching', 'consulting coaching sales strategy', 'https://saleswayfinder.com/'),
      b('HIVE 309', 'Coworking, meeting rooms and a video studio', 'coworking office meeting space video studio incubator', 'https://hive309.com/'),
      b('Sneakerbox', 'Shoe store', 'shoes sneakers retail', 'https://bnsneakerbox.com/') ] },
    { id: 'lana', name: 'Lana Branch', role: 'Member', biz: [
      b('Comprehensive Health Services', 'Home health, healthcare staffing, CPR classes', 'health nurse staffing homecare cpr classes hiring', 'https://www.comprehensivehs.com/'),
      b('CHS Transport', 'Medical transportation', 'transport ride medical', ''),
      b('Fun 4 Hours', 'Ask Lana about it', 'fun', 'http://fun4hours.com') ] },
    { id: 'kevin', name: 'Kevin Franz', role: 'Member', biz: [
      b('Perissos Digital Marketing', 'Digital marketing', 'marketing advertising website online social', 'https://perissosdigitalmarketing.com/', false),
      b('Need To Order Printing', 'Printing', 'printing signs flyers cards merch', 'https://needtoorder.com/', false),
      b('Coffee With Einstein Coffee Co.', 'Coffee company', 'coffee drinks catering', 'http://coffeewitheinstein.com/', false) ] },
    { id: 'lizzie', name: 'Lizzie Kalafut', role: 'Member', biz: [
      b('Grove Street Bakery', 'Bakery', 'bakery cake dessert catering food', 'https://www.grovestreetbakery.com/', false) ] },
    { id: 'lauri', name: 'Lauri Meins', role: 'Member', biz: [
      b('The Cat’s Meow Cafe', 'Cafe', 'cafe coffee food cats', 'https://www.facebook.com/p/The-Cats-Meow-Cafe-100093480843856/', false),
      b('Hello Beautiful Hair Salon', 'Hair salon', 'hair salon beauty wedding', 'https://www.facebook.com/p/Hello-Beautiful-Hair-Salon-100050417245713/', false),
      b('Pure Envy Salon and Spa', 'Salon and spa', 'hair salon spa beauty wedding relax', 'https://www.pureenvysalonspa.com/', false),
      b('Central Illinois Athlete’s Club', 'Athletes club', 'fitness gym athletes sports', 'https://www.facebook.com/p/Central-Illinois-Athletes-Club-61552519113135/', false),
      b('Dust2Glory Fitness', 'Fitness', 'fitness gym workout health', 'https://www.facebook.com/dust2glory.fitness/', false) ] },
    { id: 'julie', name: 'Julie Navickas', role: 'Member', biz: [
      b('Julie Navickas, Author', 'Romance author', 'writing author book', 'https://www.authorjulienavickas.com/') ] },
    { id: 'aimee', name: 'Aimee Biles', role: 'Member', biz: [
      b('Normal Flight Volleyball', 'Volleyball club', 'volleyball sports youth athletes', 'https://normalflightvbc.leagueapps.com/', false),
      b('Flight Club', 'Part of Normal Flight', 'volleyball sports youth', 'https://normalflightvbc.leagueapps.com/pages/FlightClub', false) ] },
    { id: 'liz', name: 'Liz Walsh', role: 'Member', biz: [
      b('Liz Walsh Photography', 'Photography', 'photo photography headshots wedding', 'https://www.lizwalsh.net/') ] },
    { id: 'scritchlow', name: 'Ryan Scritchlow', role: 'Member', biz: [
      b('Scritchlow Enterprises', 'Landscaping, hydroseeding and snow removal', 'landscaping lawn snow plow concrete lights', 'https://www.scritchlow.com/'),
      b('The Scritchlow Agency', 'COUNTRY Financial insurance', 'insurance financial', 'http://scritchlowagency.com/') ] },
    { id: 'wilke', name: 'Ryan Wilke', role: 'Member', biz: [
      b('Project SOS', 'Ask Ryan about it', 'sos', ''),
      b('Collective Soul', 'Web hosting and AI website editing for members', 'website hosting web online ai tech computer', '') ] },
    { id: 'kristen', name: 'Kristen Rae', role: 'Member', nophoto: true, biz: [] }
  ];
})();
