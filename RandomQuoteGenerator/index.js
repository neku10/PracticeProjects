const quotes =[
    "Two basic rules about winning in life: If you don\'t bet, you can\'t win. If you lose all your chips, you can\'t bet.",

    "The three most harmful addictions are heroin, carbohydrates, and a monthly salary.",

    "In theory, there is no difference between theory and practice. In practice, there is.",

    "Freedom is not something that can be given; freedom is something you take. And people are as free as they want to be.",

    "If I always did what I was qualified to do, I\'d still be pushing a broom somewhere.",

    "Things that have never happened before happen all the time.",

    "Old enemies and new friends can\'t harm you; new enemies and old friends can.",

    "Multi-tasking stems from the desire to overcome the finiteness of time. And that is why it is rooted in the awareness of mortality: our greatest fear of all.",

    "No amount of guilt can change the past. No amount of anxiety can change the future.",

    "Once we find our ideal spouse, career, friends, we realize how much time we squandered by not moving on sooner.",

    "Progress happens too slowly to notice, but setbacks happen too quickly to ignore.",

    "Avoiding danger is no safer in the long run than outright exposure. Life is either a daring adventure or nothing.",

    "Life can be much broader once you discover one simple fact: Everything around you that you call life was made up by people that were no smarter than you and you can change it, you can influence it, you can build your own things that other people can use.",

    "When a person can\'t find a deep sense of meaning, they distract themselves with pleasure.",

    "In the end, winning is sleeping better.",

    "You will be remembered for your best work, but followed for your average.",

    "If you don\'t know where you are going you\'ll end up someplace else.",

    "There are some people who, if they don\'t already know, you can\'t tell them.",

    "If you just sit and observe, you will see how restless your mind is. If you try to calm it, it only makes it worse, but over time it does calm, and when it does, there\'s room to hear more subtle things–that\'s when your intuition starts to blossom and you start to see things more clearly and be in the present more. Your mind just slows down, and you see a tremendous expanse in the moment. You see so much more than you could see before.",
    "A dream written down with a date becomes a goal. A goal broken down into steps becomes a plan. A plan backed by action makes your dreams come true.",

    "Your future needs you. Your past doesn\'t.",

    "Independence, to me, doesn\'t mean you\'ll stop working. It means you only do the work you like with people you like at the times you want for as long as you want.",

    "If you want to be useful, you can always start now, with only 1% of your grand vision. It\'ll be a humble prototype… but you\'ll be in the game. You\'ll be ahead of the rest because you actually started, while others are waiting for the finish line to magically appear at the starting line.",

    "Everything can be taken from a man but one thing: the last of the human freedoms—to choose one\'s attitude in any given set of circumstances, to choose one\'s own way.",

    "You are given the gift of life in order to discover what your gift in life is. You will complete your mission when you figure out what your mission is. This is not a paradox. This is the way.",

    "The two most important days in your life are the day you are born and the day you find out why.",

    "Knowledge is power but enthusiasm pulls the switch.",

    "Mastery is the best goal because the rich can\'t buy it, the impatient can\'t rush it, the privileged can\'t inherit it, and nobody can steal it. You can only earn it through hard work. Mastery is the ultimate status.",

    "Knowledge is only potential power. It becomes power only when, and if, it is organized into definite plans of action, and directed to a definite end.",

    "Where your fear is, there is your task.",

    "Show me your calendar and I will tell you your priorities. Tell me who your friends are, and I\'ll tell you where you\'re going.",

    "Persistent people begin their success where others end in failure.",
]

const quoteElement = document.getElementById("quote")
let usedQuotes = new Set()

function generateQuote(){
    if(usedQuotes.size==quotes.length) usedQuotes.clear()

    while(true){
        let randomIndex = Math.floor(Math.random() * quotes.length)
        if(usedQuotes.has(randomIndex)) continue

        quoteElement.innerHTML = quotes[randomIndex]
        usedQuotes.add(randomIndex)
        break

    }
}