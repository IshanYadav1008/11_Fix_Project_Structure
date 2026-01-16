#                               Fixed Project Structure 
#                           ===============================

📁 Final Project Structure Diagram
==================================

11_Fix_Project_Structure
│
├── server.js
│
├── package.json
├── package-lock.json
│
└── src/
    │
    ├── config/
    │   ├── db.js
    │   ├── passport.js
    │   └── jwt.js
    │
    ├── routes/
    │   ├── userRoutes.js
    │   └── postRoutes.js
    │
    ├── controllers/
    │   ├── user.controller.js
    │   └── post.controller.js
    │
    ├── models/
    │   ├── User.js
    │   └── Post.js
    │
    ├── middleware/
    │   ├── jwtAuth.js
    │   ├── role.js
    │   └── authorizeOwnerOrAdmin.js
    │
    ├── utils/          (optional but useful)
    │   └── helpers.js  (ya kuch bhi)
    │
    └── views/          (optional - agar HTML/Jade/EJS use karoge to)
        └── ...

==================================================================================

1. Lekin hmara ye project abhi filhal yhi "10_User_Roles" project hai 
   mtlb same hai kyuki humne copy kiya hai bas naam hi toh folder 
   ka change kr diya hai usse project thodi naa change ho jayega.

   Agr hum apne es project mai koi change krke ise deploy krenge toh 
   ye GITHUB pr same es '10_User_Roles' waali repo mai push ho jayega.

   Lekin hum aisa nhi chahte hume ise alg se push krna hai.

* Toh iske liye sbse pehle hume es project mai se '.git' folder ko hatana 
  pdega kyuki abhi .git folder same hai, es project k liye hume new .git 
  folder banana hai toh pehle old waale ko remove krna padega.

  Toh uski command hai:

Command:
--------

=> rm -rf .git

=> git status

fatal: not a git repository (or any of the parent directories): .git

* Toh ab .git folder hat gaya hai yaani ab ye git repo nhi hai toh hum 
  ab ise starting se ek new git repo banayenge.

<-------------------------------------------------------------------------------->

* Ab hum apne es project ko git repo banayenge:

Commands:
---------

=> git init

=> git status

================================================================================

2. Lekin hume apne es project ke liye new DB chyiae toh uske liye ab hum
   kya krenge:

   .env file mai jayenge.

=> .env  // Or isme last mai ye name ('11_Fix_Project_Structure') add kr 
            denge.

# URL of Local MongoDB Server
MONGODB_URL_LOCAL = mongodb://localhost:27017/11_Fix_Project_Structure

================================================================================

# 5.                                POSTMAN:
#                                   ========

STEP 1️⃣ Create User
-------------------

* Ab hum signup krenge:

=> 10_User_Roles => POST => http://localhost:3000/user/signup => Body => raw => JSON

{
  "name":"Ishan",
  "email":"i@gmail",
  "username":"ishan",
  "password":"12345",
  "role":"admin"
}

=> Send

O/P:
----
{
    "response": {
        "name": "Ishan",
        "email": "i@gmail",
        "username": "ishan",
        "password": "$2b$10$ePQ7TeRr89X.M1h3n2gGwebGiQDurGpSkq0lKpVsrfmpBOu30DPiO",
        "role": "admin",
        "_id": "6969c9128892f30149525598",
        "__v": 0
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5NjljOTEyODg5MmYzMDE0OTUyNTU5OCIsInVzZXJuYW1lIjoiaXNoYW4iLCJyb2xlIjoiYWRtaW4iLCJpYXQiOjE3Njg1NDA0MzR9.38krWT-HLX8SBdeO_4Qf6bTbefIpnFrA5u2KBycONWM",
    "message": "Signup successful"
}

----------------------------------------------------------------------------------

STEP 2️⃣ Ab hum login krenge:
----------------------------

=> 10_User_Roles => POST => http://localhost:3000/user/login => Body => raw => JSON

{
    "username"          : "ishan",
    "password"          : "12345"
}

=> Send

O/P:
----
{
    "message": "Login successful",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5NjljNjIyNzEyMGQyODg0M2JiMTBkOSIsInVzZXJuYW1lIjoiaXNoYW4iLCJyb2xlIjoidXNlciIsImlhdCI6MTc2ODU0MDQ2OX0.eMz1yCO2j9tQ3X9V5Gy-0UsIr9y415xtYEExsxZDs68"
}

----------------------------------------------------------------------------------

STEP 3️⃣ Get all users
---------------------

* Ab hum saare users ko get krenge lekin ye sirf Admin kar sakta hai

=> GET => http://localhost:3000/posts/user/ => Authorization => Bearer Token 

=> Insert Admin Token => Send => 

O/P: Toh saare users ki list hume show ho jayegi.
----

----------------------------------------------------------------------------------

STEP-4 : Get user by its ID
---------------------------

=> GET => http://localhost:3000/user/profile/6963c2c02c29ff1a25f0a8a8 => 

=> Authorization => Bearer Token => Yaha hum yaa toh es ID waale user ka
                                    token daal sakte hai yaa Admin ka or 
                                    kisi user ka nhi. 

=> Send

O/P:
----
{
    "user": {
        "_id": "6963c2c02c29ff1a25f0a8a8",
        "name": "Saman Raja Chauhan",
        "email": "s@gmail",
        "username": "saman",
        "password": "$2b$10$z8woctoOH5kb19zTa.ypLegKAmHRtPeag7/FIl0dVayGAVdwMr/Py",
        "role": "user",
        "__v": 0
    }
}

----------------------------------------------------------------------------------

STEP-5 : update user by its ID
------------------------------

* Yaha hum user ko update krenge or uske liye uski ID insert krenge URL mai
  lekin Token bhi chyiae hoga or vo yaa toh es ID waale user ka hona chyiae 
  yaa phir Admin ka.

PUT => http://localhost:3000/user/6963c2c02c29ff1a25f0a8a8 => BODY => raw

=> JSON => Authorizarion => Bearer Token => Admin yaa es ID waale User ka

{
  "name":"Saman Raja Chauhan"
}

=> Send

O/P:
----
{
    "_id": "6963c2c02c29ff1a25f0a8a8",
    "name": "Saman Raja Chauhan",
    "email": "s@gmail",
    "username": "saman",
    "password": "$2b$10$z8woctoOH5kb19zTa.ypLegKAmHRtPeag7/FIl0dVayGAVdwMr/Py",
    "role": "user",
    "__v": 0
}

----------------------------------------------------------------------------------

STEP-6 : Ab admin normal user ko admin banayega:
------------------------------------------------

=> PUT => http://localhost:3000/user/admin/6961f4d894d6efd1e95135ac (ye User ID hai) 

=> Authorization => Bearer Token => Insert Admin Token => Send

O/P:
----
{
    "message": "User promoted to admin"
}

* Humne URL mai jis user ki ID insert ki thi vo user ab Admin bann chuka hai.

----------------------------------------------------------------------------------

STEP-7 : Ab user ko delete karna hai:
-------------------------------------

=> DELETE => http://localhost:3000/user/6961f5ac25eebb421cda0429 (Jis user ko delete
                                                                  krna hai uski ID)

=> Authorization => Bearer Token => Jis usko ko delete krna hai uska Token yaa
                                    Admin ka Token.

=> Send

O/P:
----
{
    "message": "user deleted successfully"
}

==================================================================================

6. Ab hum posts create krenge or har-ek post mai us user ki id assign krenge
   jiske liye hume post create karni hai:

=> user_posts => POST => http://localhost:3000/user/signup => Body => raw => JSON

{
    "title"          : "This is my 1st post title",
    "content"        : "This is my 1st post content",
    "user"           : "6961f4d894d6efd1e95135ac"
}

=> Send

O/P:
----
{
    "title": "This is my 1st post title",
    "content": "This is my 1st post content",
    "user": "6961f4d894d6efd1e95135ac",
    "_id": "6965069896cfd197698b9a06",
    "__v": 0
}

{
    "title": "This is my 1st post title",
    "content": "This is my 1st post 2nd content",
    "user": "6961f4d894d6efd1e95135ac",
    "_id": "696506bc96cfd197698b9a08",
    "__v": 0
}

----------------------------------------------------------------------------------

* Getting user all posts:

user_posts => GET => http://localhost:3000/post/user/6965079596cfd197698b9a0c

=> Send

O/P:
----
[
    {
        "_id": "696507d296cfd197698b9a10",
        "title": "This is my 1st post title",
        "content": "This is my 1st post content",
        "user": {
            "_id": "6965079596cfd197698b9a0c",
            "name": "Ishan Yadav",
            "email": "i@gmail",
            "username": "ishan",
            "password": "$2b$10$9Lc0pqqwSarJka83Be400OpCqXM4HDPg51o2RxjgvcGHZzZk/0Ohq",
            "role": "admin",
            "__v": 0
        },
        "__v": 0
    },
    {
        "_id": "696507da96cfd197698b9a12",
        "title": "This is my 1st post title",
        "content": "This is my 1st post 2nd content",
        "user": {
            "_id": "6965079596cfd197698b9a0c",
            "name": "Ishan Yadav",
            "email": "i@gmail",
            "username": "ishan",
            "password": "$2b$10$9Lc0pqqwSarJka83Be400OpCqXM4HDPg51o2RxjgvcGHZzZk/0Ohq",
            "role": "admin",
            "__v": 0
        },
        "__v": 0
    }
]

==================================================================================

7. Ab GITHUB pr jaa kr new repo create krenge:

Ab local git repo ko remote se kaise connect kare ??

jaise GitHub se kyuki hume hmara code ab online kahi par rakhna 
hai or uske liye GitHub ek free hoisting service provide krta 
hai code ko save or manage karne ke liye:
   
STEPS:
------
=> google => github => signin => email
                                 password

* Ab hum ek new repo banayenge:
-------------------------------

=> new repository => Repository name => 11_Fix_Project_Structure

=> public => create repository

Command:
--------
git remote add origin https://github.com/IshanYadav1008/11_Fix_Project_Structure.git

* Ab hmri local repo, remote repo se connect ho chuki hai.

==================================================================================

* Ab hum apni local repo ko push krenge:

Commands:
---------

=> git status

=> git add .

=> git commit -m "Updated the Project Structure"

=> git push origin master

==================================================================================

#                           Many to One Model Relations 
#                           ===========================

***VERY VERY MOST IMPORTANT***

🔑 ONE LINE TRUTH (yaad rakh lo)

One-to-Many = Many-to-One (same relation)
Sirf bolne / dekhne ka angle alag hota hai

🔁 Tumhara User–Post example hi Many-to-One bhi hai:

Tumne pehle kya banaya tha:

. User 1 ────< Post 100

Isko bol sakte ho:
------------------
-> User ke liye → One-to-Many (User has many posts)

-> Post ke liye → Many-to-One (Many posts belong to one user)

👉 Code bilkul same रहता है

🧩 Visual memory trick
----------------------
Foreign key jis model me hoti hai
👇
Wahi MANY side hoti hai

Tumhare case me: 'Post → userId'

➡️ Post = MANY
➡️ User = ONE

🏁 FINAL CONFUSION BREAKER
--------------------------
User–Post jo tumne banaya tha wahi One-to-Many bhi hai aur wahi Many-to-One bhi

Difference sirf itna hai:

-> Tum kis side se bol rahe ho
-> Tum kis side se data dekh rahe ho