import React from 'react';
import { Menu, Users, CheckCircle, Star, Award, Dumbbell, Pizza, MessageCircle, Clock, Phone, Mail, Facebook, Instagram, Youtube } from 'lucide-react';

import { HeroScrollDemo } from './components/HeroScrollDemo';

const TopBar = () => (
  <div className="bg-white text-gray-800 text-xs md:text-sm py-2 px-4 flex justify-center items-center gap-2 font-medium border-b border-gray-200">
    <CheckCircle className="w-4 h-4 text-[#B08D57]" />
    Train in a trusted environment
  </div>
);

const Navbar = () => (
  <nav className="absolute top-0 left-0 w-full z-50 flex items-center justify-between p-4 md:px-8">
    <div className="flex items-center gap-2 text-white font-bold text-2xl tracking-widest">
      <Dumbbell className="w-8 h-8 text-[#B08D57]" />
      COACH UMAR
    </div>
    <div className="flex items-center gap-4">
      <button 
        onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
        className="hidden md:block border border-[#B08D57] bg-[#B08D57]/20 hover:bg-[#B08D57] text-white px-6 py-2 text-sm font-bold uppercase transition">
        Free Trial Training
      </button>
      <Menu className="w-8 h-8 text-white cursor-pointer" />
    </div>
  </nav>
);

const Hero = () => (
  <section className="relative h-screen flex items-center justify-center text-center px-4">
    <div className="absolute inset-0 z-0 bg-black">
      <img src="/Umar%20bhai%201.jpg" alt="Coach Umar" className="w-full h-full object-contain md:object-cover object-center opacity-80" />
      <div className="absolute inset-0 bg-black/50"></div>
    </div>
    <div className="relative z-10 max-w-3xl flex flex-col items-center">
      <h1 className="text-4xl md:text-6xl font-extrabold text-white uppercase tracking-wider mb-4">
        Personal Training<br/>
        <span className="text-[#B08D57]">Truly Personal</span>
      </h1>
      <p className="text-xl md:text-2xl text-white italic mb-6">
        Truly personal in a private gym
      </p>
      <p className="text-gray-300 mb-8 max-w-xl">
        One-on-one training: personal with all the peace, space, and focus on you and your goals.
      </p>
      <button 
        onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
        className="bg-[#B08D57] hover:bg-[#9a7b4c] text-white px-8 py-4 font-bold uppercase tracking-widest transition">
        Start Personal Training
      </button>
    </div>
  </section>
);

const Features = () => (
  <section className="bg-[#1a1a1a] text-white py-16 px-4">
    <div className="max-w-4xl mx-auto text-center">
      <h2 className="text-3xl font-bold uppercase mb-2">Why Personal Training<br/><span className="text-[#B08D57]">With Coach Umar?</span></h2>
      <p className="text-gray-400 mb-12">We list the most important reasons for you.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="flex flex-col items-center">
          <Users className="w-10 h-10 text-[#B08D57] mb-4" />
          <h3 className="font-bold text-lg mb-2">All attention on you</h3>
          <p className="text-gray-400 text-sm">With Coach Umar, it's all about you.</p>
        </div>
        <div className="flex flex-col items-center">
          <CheckCircle className="w-10 h-10 text-[#B08D57] mb-4" />
          <h3 className="font-bold text-lg mb-2">200+ Fit Clients went before you!</h3>
          <p className="text-gray-400 text-sm">You'll meet them at the next Fit-drinks!</p>
        </div>
        <div className="flex flex-col items-center">
          <Star className="w-10 h-10 text-[#B08D57] mb-4" />
          <h3 className="font-bold text-lg mb-2">Train in a private gym</h3>
          <p className="text-gray-400 text-sm">No onlookers, good equipment, clean gym.</p>
        </div>
        <div className="flex flex-col items-center">
          <Award className="w-10 h-10 text-[#B08D57] mb-4" />
          <h3 className="font-bold text-lg mb-2">Professional coaching</h3>
          <p className="text-gray-400 text-sm">With 30 years of experience, you are assured of experienced trainers</p>
        </div>
      </div>
    </div>
  </section>
);

const InfoSection = ({ image, title, subtitle, text, buttonText }: any) => (
  <section className="py-12 px-4 max-w-4xl mx-auto flex flex-col items-center text-center">
    <img src={image} alt={title} loading="lazy" decoding="async" className="w-full h-auto max-h-[600px] object-contain bg-gray-50 mb-8 rounded-xl shadow-md" />
    <h2 className="text-2xl md:text-3xl font-bold uppercase mb-2">{title}</h2>
    {subtitle && <h3 className="text-lg md:text-xl italic text-gray-600 mb-4">{subtitle}</h3>}
    <p className="text-gray-700 mb-8 leading-relaxed max-w-3xl">{text}</p>
    {buttonText && (
      <button 
        onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
        className="bg-[#B08D57] hover:bg-[#9a7b4c] text-white px-8 py-4 font-bold uppercase text-sm tracking-wider transition">
        {buttonText}
      </button>
    )}
  </section>
);

const Pillars = () => (
  <section className="py-16">
    <div className="text-center px-4 mb-12">
      <h2 className="text-2xl font-bold uppercase mb-2">Personal Training Plan</h2>
      <p className="text-gray-600 max-w-2xl mx-auto">Your personal training plan is set out in three equally important pillars: Training, Nutrition & Coaching.</p>
    </div>
    
    <div className="flex flex-col">
      <div className="bg-[#fdfbf7] py-12 px-4">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8">
           <div className="md:w-1/3 flex justify-center order-1 md:order-1">
             <Dumbbell className="w-32 h-32 text-[#B08D57] stroke-1" />
           </div>
           <div className="md:w-2/3 order-2 md:order-2">
             <h3 className="text-xl font-bold uppercase mb-4">Training</h3>
             <p className="text-gray-700">The basis of your training plan is of course training. During the first training, we want to get the best possible picture of your body (strength, balance, endurance). From here we take a step forward every training. Here too: we adapt to your pace. There is no right or wrong here. The only thing that counts is that you become better than you were before.</p>
           </div>
        </div>
      </div>
      <div className="bg-[#f4f0ec] py-12 px-4">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8">
           <div className="md:w-2/3 order-2 md:order-1">
             <h3 className="text-xl font-bold uppercase mb-4">Nutrition</h3>
             <p className="text-gray-700">In addition to training and coaching, we will of course also look at your nutrition. We want to get a good picture of your current eating habits. From there, we will improve step by step. We adapt to your pace. There is no right or wrong. The only thing that counts is progress.</p>
           </div>
           <div className="md:w-1/3 flex justify-center order-1 md:order-2">
             <Pizza className="w-32 h-32 text-[#B08D57] stroke-1" />
           </div>
        </div>
      </div>
      <div className="bg-[#fdfbf7] py-12 px-4">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8">
           <div className="md:w-1/3 flex justify-center order-1 md:order-1">
             <MessageCircle className="w-32 h-32 text-[#B08D57] stroke-1" />
           </div>
           <div className="md:w-2/3 order-2 md:order-2">
             <h3 className="text-xl font-bold uppercase mb-4">Coaching</h3>
             <p className="text-gray-700">As a personal trainer, we naturally provide training and work on a healthy and balanced diet, but the most important role we have is that of a coach. To achieve your goals, a degree of behavioral change is required in the long term. After all, a diet or training that you cannot sustain for more than 10 weeks is of no use to you. Step by step we will look for the perfect balance in your life.</p>
           </div>
        </div>
      </div>
      <div className="bg-[#1a1a1a] text-white py-12 px-4">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8">
           <div className="md:w-2/3 order-2 md:order-1">
             <h3 className="text-xl font-bold uppercase mb-4">Not only during training sessions</h3>
             <p className="text-gray-400">We don't just coach you during training sessions, we are also there for you outside of training. Do you have a party and don't know what's best to eat? Do you have a question about something you heard or read? You can always contact your coach. This way you are never alone and nothing stands in the way of your success!</p>
           </div>
           <div className="md:w-1/3 flex justify-center order-1 md:order-2">
             <Clock className="w-32 h-32 text-[#B08D57] stroke-1" />
           </div>
        </div>
      </div>
    </div>
  </section>
);

const DuoTraining = () => (
  <section className="py-12 px-4 max-w-4xl mx-auto flex flex-col items-center text-center">
    <img src="/pexels-ivan-s-4164765.jpg" alt="Duo Training" loading="lazy" decoding="async" className="w-full h-auto max-h-[600px] object-contain bg-gray-50 mb-8 rounded-xl shadow-md" />
    <h2 className="text-2xl md:text-3xl font-bold uppercase mb-2">DO YOU WANT TO WORK OUT TOGETHER WITH DUO TRAINING?</h2>
    <h3 className="text-lg md:text-xl italic text-gray-600 mb-4">Working out together, personal guidance</h3>
    <p className="text-gray-700 mb-8 leading-relaxed max-w-3xl">
      Do you prefer to work out together with your partner or a friend? Then <span className="text-[#B08D57]">Duo Training</span> with Coach Umar is for you! You can work out together under the professional and personal guidance of an experienced personal trainer. You train in one of our private studios, without onlookers, and receive personal training as a duo. This way you work together on your sporting goals with a good push to exercise regularly.
    </p>
    <button 
      onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
      className="bg-[#B08D57] hover:bg-[#9a7b4c] text-white px-8 py-4 font-bold uppercase text-sm tracking-wider transition">
      MORE ABOUT DUO TRAINING
    </button>
  </section>
);

const PricingCard = ({ title, price, subtitle, features, highlighted = false, buttonText = "REQUEST TRIAL TRAINING", subPriceBadge }: any) => (
  <div className={`p-8 flex flex-col items-center text-center border-2 ${highlighted ? 'bg-[#B08D57] border-[#B08D57] text-white' : 'bg-[#222] border-[#B08D57] text-white'}`}>
    {highlighted && <span className="bg-white text-[#B08D57] text-xs font-bold px-3 py-1 rounded-full uppercase mb-4">Most Chosen</span>}
    <h3 className="text-lg font-bold mb-4">{title}</h3>
    <div className="text-4xl font-extrabold mb-2">₹ {price}</div>
    {subtitle && <div className="text-sm mb-6 opacity-80">{subtitle}</div>}
    <p className="mb-8 flex-grow">{features}</p>
    {subPriceBadge && <div className="bg-[#333] text-white text-xs px-3 py-1 rounded mb-6">{subPriceBadge}</div>}
    <button 
      onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
      className={`w-full py-3 font-bold uppercase text-sm tracking-wider transition ${highlighted ? 'bg-[#1a1a1a] text-white hover:bg-black' : 'bg-[#B08D57] text-white hover:bg-[#9a7b4c]'}`}>
      {buttonText}
    </button>
  </div>
);

const Pricing = () => (
  <section className="bg-[#1a1a1a] py-16 px-4">
    <div className="max-w-5xl mx-auto">
      <div className="text-center text-white mb-12">
        <h2 className="text-3xl font-bold uppercase mb-2">Personal Training Rates</h2>
        <h3 className="text-xl italic text-[#B08D57] mb-4">Treat yourself to the luxury of 1-on-1 training in a private studio</h3>
        <p className="text-gray-400 max-w-3xl mx-auto">You can choose from various personal training packages with us. Are you unable to train every week? Then a punch card is the most logical option. You pay per training, without obligation. However, our experience shows that it is very important to make sports part of your week. With a subscription, you are assured of your weekly moment of coaching and training. You have a push to keep training and it also saves on the costs for personal training because your holidays are already calculated.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <PricingCard 
          title="Monthly subscription (2 workouts per week)"
          price="45,000"
          subtitle="per month"
          features="Two hours of exercise a week with your personal trainer."
        />
        <PricingCard 
          title="Monthly subscription (1 workout per week)"
          price="22,500"
          subtitle="Most chosen option!"
          features="Your weekly push to work out."
          highlighted={true}
        />
        <PricingCard 
          title="Monthly subscription (3 workouts per week)"
          price="63,000"
          subtitle="per month"
          features="Intensive training three times a week for really fast results."
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
         <PricingCard 
          title="Punch card (10 workouts)"
          price="60,000"
          subPriceBadge="₹ 6,000 PER WORKOUT!"
          features="Ten Personal Training sessions, without further obligations."
        />
         <PricingCard 
          title="Punch card (4 workouts)"
          price="26,000"
          subPriceBadge="₹ 6,500 PER WORKOUT"
          features="A punch card of four workouts that you can schedule yourself."
        />
         <PricingCard 
          title="Single workout"
          price="6,750"
          subPriceBadge="PER SESSION"
          features="The price for booking one single workout."
        />
      </div>
    </div>
  </section>
);

const Testimonials = () => (
  <section className="py-24 px-4 relative overflow-hidden bg-white">
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15rem] md:text-[25rem] font-extrabold text-transparent pointer-events-none select-none z-0" style={{ WebkitTextStroke: '2px #f0f0f0' }}>
      4.8
    </div>
    
    <div className="relative z-10 max-w-3xl mx-auto text-center">
      <div className="flex items-center justify-center gap-2 mb-4">
        <img src="/download%20(2).webp" alt="Google" className="w-8 h-8 object-contain" />
        <span className="text-2xl font-bold">4.8</span>
        <div className="flex text-yellow-400">
          <Star className="w-5 h-5 fill-current" />
          <Star className="w-5 h-5 fill-current" />
          <Star className="w-5 h-5 fill-current" />
          <Star className="w-5 h-5 fill-current" />
          <Star className="w-5 h-5 fill-current" />
        </div>
      </div>
      <p className="text-gray-600 mb-8">Our average score from <a href="#" className="underline font-bold">45 Google reviews</a>. Want to <a href="#" className="underline font-bold">leave a review</a> too?</p>
      
      <blockquote className="text-xl md:text-2xl italic font-medium text-gray-800 mb-6">
        "The personal approach of Coach Umar ensures that you really notice that you are working on achieving your goals."
      </blockquote>
      <cite className="block font-bold text-gray-600 not-italic">- Rudy</cite>
      
      <div className="flex justify-center gap-2 mt-8">
        <div className="w-2 h-2 rounded-full bg-[#B08D57]"></div>
        <div className="w-2 h-2 rounded-full bg-gray-300"></div>
        <div className="w-2 h-2 rounded-full bg-gray-300"></div>
      </div>
    </div>
  </section>
);

const ContactForm = () => (
  <section className="bg-[#fdfbf7] py-16 px-4" id="contact">
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold uppercase mb-2">Book a Session</h2>
        <p className="text-gray-600">Fill out the form below and I will contact you shortly.</p>
      </div>
      <div className="bg-white p-4 md:p-8 rounded-2xl shadow-lg border border-gray-100 flex justify-center w-full overflow-hidden">
        {/* Replace the src URL below with your actual Google Form embed URL */}
        <iframe 
          src="https://docs.google.com/forms/d/e/1FAIpQLSedu1y-5fekRYGe2-o5LI4ELOmKDfKdhk1tXE6YwO9Nib_IZQ/viewform?usp=publish-editor" 
          width="100%" 
          height="800" 
          frameBorder="0" 
          marginHeight={0} 
          marginWidth={0}
          className="w-full max-w-full"
        >
          Loading…
        </iframe>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-[#1a1a1a] text-white pt-16 pb-8 px-4">
    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
      <div>
        <h4 className="font-bold text-lg mb-6 uppercase">Contact</h4>
        <address className="not-italic text-gray-400 space-y-4">
          <p>Gurugram, Haryana, India</p>
          <p className="flex items-center gap-2"><Phone className="w-4 h-4 text-[#B08D57]"/> +91 9103262648</p>
          <p className="flex items-center gap-2"><Mail className="w-4 h-4 text-[#B08D57]"/> info@coachumar.com</p>
        </address>
        <div className="flex gap-4 mt-6">
          <Facebook className="w-5 h-5 text-[#B08D57] cursor-pointer hover:text-white transition" />
          <Instagram className="w-5 h-5 text-[#B08D57] cursor-pointer hover:text-white transition" />
          <Youtube className="w-5 h-5 text-[#B08D57] cursor-pointer hover:text-white transition" />
        </div>
      </div>
      
      <div>
        <h4 className="font-bold text-lg mb-6 uppercase">Training Offer</h4>
        <ul className="text-gray-400 space-y-3">
          <li><a href="#" className="hover:text-[#B08D57] transition">Personal Training</a></li>
          <li><a href="#" className="hover:text-[#B08D57] transition">Small Group Training</a></li>
          <li><a href="#" className="hover:text-[#B08D57] transition">Part-time PT</a></li>
          <li><a href="#" className="hover:text-[#B08D57] transition">Female personal trainer</a></li>
          <li><a href="#" className="hover:text-[#B08D57] transition">Personal trainer Gurugram</a></li>
        </ul>
      </div>
      
      <div>
        <h4 className="font-bold text-lg mb-6 uppercase">Coach Umar</h4>
        <ul className="text-gray-400 space-y-3">
          <li><a href="#" className="hover:text-[#B08D57] transition">About us</a></li>
          <li><a href="#" className="hover:text-[#B08D57] transition">Experiences</a></li>
          <li><a href="#" className="hover:text-[#B08D57] transition">News</a></li>
          <li><a href="#" className="hover:text-[#B08D57] transition">Contact</a></li>
          <li><a href="#" className="hover:text-[#B08D57] transition">Most visited pages</a></li>
        </ul>
      </div>
    </div>
    
    <div className="text-center border-t border-gray-800 pt-8">
      <h2 className="text-2xl md:text-4xl font-extrabold uppercase tracking-widest">
        Keep Enjoying <span className="text-[#B08D57]">Being Fit</span>
      </h2>
      <p className="text-gray-400 mt-2">Come work out with Coach Umar</p>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="font-sans text-gray-900 bg-white">
      <TopBar />
      <div className="relative">
        <Navbar />
        <Hero />
      </div>
      <Features />
      <HeroScrollDemo />
      <InfoSection 
        image="/Umar%20bhai%202.jpg"
        title="WHAT IS PERSONAL TRAINING IN GURUGRAM?"
        subtitle="How are we going to help you?"
        text="If you want physical guidance to work on your weight, (mental) health, and appearance, personal training is the best investment you can make. With Coach Umar, it's all about the first part of the term: personal. We are here for you! You have your own personal goals. Maybe your goals are physical and you want to lose weight, gain weight, or build strength. Maybe you want to go through life with more self-confidence. Or maybe you have a very specific goal for working out. Whatever the goal is: you haven't succeeded yet. Until now. Because we are going to help you."
        buttonText="REQUEST TRIAL TRAINING"
      />
      <InfoSection 
        image="/umar%20bhai%203.jpg"
        title="WHAT CAN YOU EXPECT FROM PERSONAL TRAINING?"
        text="When you sign up with us, we first want to get to know you better. We schedule an intake interview (physical or by phone) so that we can properly map out your current situation. Of course, there is also plenty of room for your questions about the trainers, the studio, or our working methods. We would like to know what your goals are, but also why you haven't achieved them yet. We also look at the various factors that can influence this (work, private life, and social environment). With this information and our years of experience as trainers and coaches, we create an outline of the plan that is most suitable for you."
        buttonText="WANT TO KNOW MORE? CONTACT US!"
      />
      <InfoSection 
        image="/umar%20bah%204.jpg"
        title="WHERE DO YOU TRAIN DURING PERSONAL TRAINING WITH COACH UMAR?"
        subtitle="Take a look at our private studios at the Tramsingel."
        text="When you are training, it is of course best if you can do this in peace, without having to wait for fellow athletes and without onlookers. Coach Umar is the right choice for you, because with us you train in one of our private studios. This way you can be sure that you can work on your personal goals in peace. Our studios are equipped with professional training equipment for every form of training."
      />
      <Pillars />
      <DuoTraining />
      <Pricing />
      <Testimonials />
      <ContactForm />
      <Footer />
    </div>
  );
}
