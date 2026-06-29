// ========================== WOMEN SCHEMES ==========================

const womenSchemes = [

{
    id:1,

    name:"Sukanya Samriddhi Yojana",

    category:"Women",

    description:"A savings scheme for the girl child to encourage long-term financial security.",

    benefits:[
        "High interest rate",
        "Tax benefits",
        "Long-term savings"
    ],

    documents:[
        "Birth Certificate",
        "Aadhaar Card",
        "Passport Size Photo"
    ],

    eligibilityQuestions:[

        {
            question:"Are you an Indian Citizen?",
            type:"boolean",
            answer:true
        },

        {
            question:"Is the child a girl?",
            type:"boolean",
            answer:true
        },

        {
            question:"Girl's Age",
            type:"number",
            operator:"<",
            answer:10
        }

    ]

},

{

    id:2,

    name:"PM Matru Vandana Yojana",

    category:"Women",

    description:"Financial assistance for pregnant and lactating mothers.",

    benefits:[
        "Cash assistance",
        "Nutrition support"
    ],

    documents:[
        "Aadhaar Card",
        "Bank Passbook",
        "Pregnancy Certificate",
        "hospital bill"
    ],

    eligibilityQuestions:[

        {
            question:"Are you an Indian Citizen?",
            type:"boolean",
            answer:true
        },

        {
            question:"Are you pregnant?",
            type:"boolean",
            answer:true
        },

        {
            question:"Age",
            type:"number",
            operator:">=",
            answer:19
        }

    ]

}

];



// ========================== FARMER SCHEMES ==========================

const farmerSchemes = [

{

    id:1,

    name:"PM Kisan Samman Nidhi",

    category:"Farmer",

    description:"Income support scheme for eligible farmers.",

    benefits:[
        "₹6000 yearly assistance",
        "Direct Benefit Transfer"
    ],

    documents:[
        "Aadhaar Card",
        "Land Records",
        "Bank Passbook"
    ],

    eligibilityQuestions:[

        {
            question:"Are you an Indian Citizen?",
            type:"boolean",
            answer:true
        },

        {
            question:"Are you a Farmer?",
            type:"boolean",
            answer:true
        },

        {
            question:"Do you own agricultural land?",
            type:"boolean",
            answer:true
        }

    ]

},

{

    id:2,

    name:"PM Fasal Bima Yojana",

    category:"Farmer",

    description:"Crop insurance scheme for farmers.",

    benefits:[
        "Insurance against crop loss",
        "Financial security"
    ],

    documents:[
        "Aadhaar Card",
        "Land Records",
        "Bank Account"
    ],

    eligibilityQuestions:[

        {
            question:"Are you an Indian Citizen?",
            type:"boolean",
            answer:true
        },

        {
            question:"Are you a Farmer?",
            type:"boolean",
            answer:true
        },

        {
            question:"Have you cultivated crops this season?",
            type:"boolean",
            answer:true
        }

    ]

}

];



// ========================== STUDENT SCHEMES ==========================

const studentSchemes = [

{

    id:1,

    name:"National Scholarship Portal",

    category:"Student",

    description:"Scholarships for eligible students studying in India.",

    benefits:[
        "Financial assistance",
        "Merit scholarships"
    ],

    documents:[
        "Income Certificate",
        "Latest Marksheet",
        "Aadhaar Card"
    ],

    eligibilityQuestions:[

        {
            question:"Are you an Indian Citizen?",
            type:"boolean",
            answer:true
        },

        {
            question:"Are you currently studying?",
            type:"boolean",
            answer:true
        },

        {
            question:"Annual Family Income (₹)",
            type:"number",
            operator:"<=",
            answer:250000
        }

    ]

},

{

    id:2,

    name:"PM Yasasvi Scholarship",

    category:"Student",

    description:"Scholarship for OBC, EBC and DNT students.",

    benefits:[
        "Scholarship amount",
        "Support for higher education"
    ],

    documents:[
        "Income Certificate",
        "Caste Certificate",
        "Marksheet"
    ],

    eligibilityQuestions:[

        {
            question:"Are you an Indian Citizen?",
            type:"boolean",
            answer:true
        },

        {
            question:"Are you currently studying?",
            type:"boolean",
            answer:true
        },

        {
            question:"Marks Percentage",
            type:"number",
            operator:">=",
            answer:60
        }

    ]

}

];