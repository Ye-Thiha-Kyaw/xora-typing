const TOPICS = [
  {
    id: "sport-free-time",
    category: "Sport & Free Time",
    title: "How Do You Spend Your Free Time?",
    text: "One of my favorite hobbies is cycling. I really enjoy cycling in my free time, especially in the evening when the sun is going down. I love watching the sunset, feeling the cool breeze on my face, and enjoying the peaceful atmosphere. Sometimes, while cycling, I feel as free as a bird flying in the sky. It helps me relax, clear my mind, and forget about my stress. I'm not really a sporty person, but cycling is something I genuinely enjoy. Overall, it's not just a sport, it's also a way to enjoy nature and one of my favorite ways to spend my free time."
  },
  {
    id: "education-online-vs-inperson",
    category: "Education",
    title: "In-Person vs Online Class",
    text: "Personally, I prefer in-person learning because I can interact directly with my teachers and classmates. For me, it's easier to understand lessons and I can ask questions immediately. Moreover, studying in a classroom helps me stay focused and motivated. Although online learning is more convenient, I get distracted easily. Therefore, I would definitely choose in-person learning."
  },
  {
    id: "education-academic-vs-extracurricular",
    category: "Education",
    title: "Academic vs Extracurricular Activities",
    text: "I believe schools should focus more on academic subjects than extracurricular activities. Academic knowledge plays an important role in students' future success and higher education. For instance, students who want to become doctors need to study subjects like biology and chemistry. In addition, a strong academic foundation can help students achieve better results in examinations and gain more opportunities in their future. On the other hand, extracurricular activities are also important for developing teamwork and communication skills. I think academics should be the main priority. Overall, schools should focus more on academic subjects while still providing opportunities for students to participate in extracurricular activities."
  },
  {
    id: "work-career",
    category: "Work & Career",
    title: "My Dream Career",
    text: "My dream career is working at a seaport control center. I've always been interested in the logistics and transportation industry, especially how ships and cargo are managed. As a worker at a seaport control center, I need to monitor ship movements and ensure that port operations run smoothly and safely. I would love to work in an international environment and gain valuable experience. Although this career involves a lot of responsibility, I am willing to learn and improve myself. So, working at a seaport control center is a career I really hope to pursue in the future."
  },
  {
    id: "travel-place",
    category: "Travelling & Places",
    title: "A Memorable Place: Kalaw",
    text: "Kalaw is one of the most memorable and beautiful places I have ever visited in Myanmar. It's famous for its beautiful mountains, cool weather, and breathtaking sea of clouds. I was attracted by the natural beauty and peaceful atmosphere of the place. Watching the clouds floating over the mountains was an unforgettable experience. I felt relaxed and connected to nature. Therefore, Kalaw is a special destination that I would love to visit again."
  },
  {
    id: "city-life",
    category: "Travelling & Places",
    title: "City Life",
    text: "I prefer city life because it offers more opportunities and makes daily life more convenient. For example, living in Bangkok allows me to access shopping malls, restaurants, public transportation, and different entertainment activities easily. I also enjoy exploring new places, trying different foods, and meeting people from different backgrounds. Another reason is that cities usually offer better opportunities for education and career development. Although traffic and noise can sometimes be stressful, I still enjoy the convenience and excitement of city life."
  },
  {
    id: "environment-climate-change",
    category: "Environment",
    title: "Climate Change & Global Warming",
    text: "Climate change is one of the most serious environmental issues in the world. It causes rising temperatures, unpredictable weather, floods, and droughts. For instance, some countries experience extremely hot summers, while others face heavy rainfall and natural disasters. I think human activities, such as cutting down trees, burning fossil fuels, and producing too much waste, contribute to these problems. To reduce climate change, people should use public transportation, save electricity, recycle, and plant more trees."
  },
  {
    id: "environment-pollution",
    category: "Environment",
    title: "Pollution",
    text: "Pollution is one of the biggest environmental problems in the world. There are different types of pollution, like air pollution, water pollution, and plastic pollution. For example, in Bangkok, traffic and vehicle emissions contribute to air pollution that can affect people's health. Water pollution and plastic waste also harm marine animals and the natural environment. To solve these problems, people should use public transportation, avoid single-use plastics, and recycle more. I believe everyone should take responsibility for keeping our environment clean and safe for the future."
  },
  {
    id: "lifestyle-pets",
    category: "Lifestyle",
    title: "Pets",
    text: "I believe pets play an important role in many people's lives because they provide companionship, happiness and emotional support. Mostly, dogs and cats are among the most popular pets, but some people also prefer keeping birds, rabbits, or other animals. In my opinion, having a pet brings several benefits. Firstly, pets can help people reduce stress, and feel less lonely, especially those who live alone. Secondly, taking care of animals teaches people important qualities such as responsibility, patience, and kindness. On the other hand, owning a pet is not always easy. Pet owners need to provide healthy food, clean water, proper shelter, and regular veterinary care. They also need to spend enough time with their pets because animals need attention and affection. Overall, I believe pets are more than just animals. They can become important members of our families and bring unconditional love into our lives. That's why I think everyone should understand the responsibility before deciding to keep a pet."
  },
  {
    id: "business-local-business",
    category: "Business & Economy",
    title: "Local Business",
    text: "I believe local business play an important role in society because they support the local economy, create job opportunities, and provide convenient services for people. Firstly, local business help improve the economy by providing employment opportunities for local residents. Secondly, local businesses often provide friendly and personalized customer service. They may understand customers' preferences and offer unique products or services. Moreover, local businesses help preserve cultural traditions. For instance, traditional restaurants and handmade product shops allow people to experience local culture. They can also attract tourists who want to explore the lifestyle of a particular community. On the other hand, local businesses face some challenges, especially from large companies and online shopping platforms. Personally, people can support local businesses by purchasing their products, recommending them to friends, and sharing positive reviews on social media. Overall, supporting local businesses is not just about shopping. It is also about helping local people, strengthening the economy, and preserving cultural identity."
  },
  {
    id: "lifestyle-creativity",
    category: "Lifestyle",
    title: "Creativity",
    text: "Creativity is the ability to use our imagination and come up with new ideas. I think it is important because it helps us solve problems, express ourselves, and think differently. For instance, when I was in middle school, we had an art and craft lesson where I learned how to crochet. Our teacher gave us homework to make something using crochet and give it to a friend as a gift. At first, I really struggled with making a slip knot and creating the first chain stitches because I had never tried crocheting before. However, after practicing several times, I finally managed to make a scarf. Although it turned out to be a little too small for my friend, she happily accepted it and appreciated my effort. I felt really proud and happy because it was the first time I had made something by hand. This experience taught me that handmade gifts are special because they show care, creativity, and effort. Overall, I believe creativity does not mean making something perfect. It means trying new things, learning from mistakes, and expressing our own ideas. It can also make our daily lives more interesting and enjoyable."
  },
  {
    id: "culture-festival",
    category: "Culture & Traditions",
    title: "Festival",
    text: "One of the most important festivals in Myanmar is the Thadingyut Festival, also known as the Lighting Festival. It is a three-day Buddhist celebration that marks the end of the Buddhist Lent, which usually takes place in October on the full moon day of the seventh month of the Myanmar calendar. During this festival, younger people visit their parents, grandparents, elders, and teachers with gifts or fruits to show respect, ask for forgiveness, and receive blessings. Sometimes, they also receive pocket money from older family members. Moreover, many streets are decorated with colorful lights, and there are traditional performances called Zat Pwe, free movie shows, and stage performances. There are also many food stalls selling traditional food. People enjoy walking around the streets, sightseeing, eating delicious food, and spending time with their families and friends. Some people also enjoy firecrackers and hot-air balloons. Personally, I think Thadingyut is a meaningful festival because it brings families and communities together. Beyond that, it promotes respect and gratitude among younger generations, reminding them to appreciate their elders and the people who have supported them."
  }
];
