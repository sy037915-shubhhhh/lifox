
let arr = [
  {
    fullName: "Aarav Sharma",
    image: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe",
    profession: "Web Developer",
    description: "Aarav is a full-stack web developer specializing in modern JavaScript frameworks and UI design.",
    tag: ["javascript", "frontend", "developer"]
  },
  {
    fullName: "Riya Verma",
    image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
    profession: "Digital Marketer",
    description: "Riya helps brands grow using social media strategy, SEO, and content marketing.",
    tag: ["marketing", "seo", "branding"]
  },
  {
    fullName: "Kabir Singh",
    image: "https://images.unsplash.com/photo-1511367461989-f85a21fda167",
    profession: "Photographer",
    description: "Kabir is a creative photographer who loves capturing portraits and travel landscapes.",
    tag: ["photography", "creative", "travel"]
  },
  {
    fullName: "Meera Kapoor",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
    profession: "UI/UX Designer",
    description: "Meera designs intuitive, user-friendly interfaces and improves digital product experiences.",
    tag: ["ui", "ux", "designer"]
  },
  {
    fullName: "Rohit Patil",
    image: "https://images.unsplash.com/photo-1527980965255-d3b416303d12",
    profession: "Software Engineer",
    description: "Rohit works on backend systems, APIs, databases, and scalable cloud architectures.",
    tag: ["backend", "cloud", "api"]
  },
    {
    fullName: "Sanya Malhotra",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
    profession: "Content Creator",
    description: "Creates engaging short videos and creative social media content."
  },
  {
    fullName: "Dev Rajput",
    image: "https://images.unsplash.com/photo-1742201408485-66d021d2003e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDI1fHx8ZW58MHx8fHx8",
    profession: "Fitness Trainer",
    description: "Helps people achieve their fitness goals with personalized workout plans."
  },
  {
    fullName: "Tara Mehra",
    image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
    profession: "Makeup Artist",
    description: "Professional makeup artist skilled in bridal and fashion makeup."
  },
  {
    fullName: "Arjun Desai",
    image: "https://images.unsplash.com/photo-1527980965255-d3b416303d12",
    profession: "Entrepreneur",
    description: "Runs a startup focused on eco-friendly tech and smart solutions."
  },
  {
    fullName: "Nidhi Chauhan",
    image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde",
    profession: "Chef",
    description: "Specializes in Indian fusion cuisine with unique flavor blends."
  }

];
var sum=''
arr.forEach(function(val){
  sum=sum+`<div class="card">
 
  <img src=${val.image} alt="">
<h3>${val.fullName}</h3>
<h4>${val.profession}</h4>
<p>${val.description}</p>
</div>`
})
var body=document.querySelector('body')
body.innerHTML=sum