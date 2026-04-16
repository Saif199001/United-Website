import React from 'react';
import { motion } from 'motion/react';
import { Shield, Target, Users, Award } from 'lucide-react';
import ownerImg from '../assets/satpal-arora.avif';
import sandeepImg from '../assets/sandeep-dixit.avif';
import sanjeevImg from '../assets/Sanjeev Lakra.avif';
import utkarshImg from '../assets/Utkarsh.avif';
import femaleImg from '../assets/female01.avif';
import ashImg from '../assets/Ashwani.jpeg';

const About: React.FC = () => {
  const team = [
    {
      name: "Satpal Arora",
      role: "Founder & CEO",
      image: ownerImg,
      bio: "Satpal Arora is a stalwart in the realm of sales, boasting over three decades of invaluable experience in the pharmaceutical sector. His journey is marked by a relentless dedication to driving growth and fostering enduring partnerships within the industry.Beyond his professional endeavors, Satpal Arora is equally passionate about the fitness industry, embodying a commitment to wellness and vitality that mirrors his approach to business. With a rare blend of expertise in pharmaceuticals and a fervent enthusiasm for fitness, he is a dynamic force poised to make impactful strides in any venture he undertakes."
    },
    {
      name: "Sanjiv Dixit",
      role: "DIRECTOR",
      image: sandeepImg,
      bio: "Sanjeev Dixit is a seasoned professional with over three decades of invaluable experience in sales, honed through dynamic roles within esteemed FMCG companies. Armed with a wealth of expertise, he has navigated the intricate landscapes of the fast-moving consumer goods industry with finesse, consistently driving growth and forging impactful relationships along the way.With a reputation for strategic vision and a relentless pursuit of excellence, Sanjeev Dixit stands as a beacon of leadership, inspiring teams and charting pathways to success in the ever-evolving world of sales."
    },
    {
      name: "Sanjeev Lakra",
      role: "PRODUCT EXPERT",
      image: sanjeevImg,
      bio: "Dr. Sanjeev Lakra, an MBBS-qualified physician, embodies a profound dedication to the well-being of others. With a keen interest in fostering health and vitality, he channels his medical expertise and passion into a relentless pursuit of holistic wellness for people struggling to stay healthy. Dr. Sanjeev's commitment to making a positive impact on people's lives is evident in his unwavering dedication to promoting health and healing. As a compassionate and advocate for wellness, he stands as a beacon of hope and healing in the health and wellness community."
    },
    {
      name: "Utkarsh Rawat",
      role: "Transforming Businesses with Digital Ingenuity",
      image: utkarshImg,
      bio: "Utkarsh Rawat is a dynamic force in the realm of digital marketing, with a rich tapestry of experience spanning the travel and media industries. His journey is marked by a holistic approach, seamlessly integrating his passion for fitness and physique into his professional endeavors. With a background in traditional media marketing, Utkarsh possesses a unique insight into deciphering between gimmicks and reality, giving him an unparalleled edge in delivering authentic value to consumers. His innovative strategies and unwavering commitment to quality make him a standout figure in the digital landscape, driving meaningful connections and impactful results."
    },
    {
      name: "Dr. Diksha Saiwal",
      role: "BPT, MPT (Neuro) Physiotherapist",
      image: femaleImg,
      bio: "Dr. Diksha Saiwal Sidhu is a highly skilled Physiotherapist, holding both BPT & MPT degrees. With extensive experience in the field, she has worked at renowned institutions such as Nanavati Hospital in Mumbai and Manipal Hospital in Bangalore. Dr. Saiwal has had the privilege of treating various celebrities, including Mandira Bedi and Rajesh Tailang and many others. She is an expert in developing & implementing effective treatment protocols tailored to individual needs. In addition to her clinical practice,    Dr. Saiwal also offers teleconsultations, providing accessible care and guidance to patients from the comfort of their homes."
    },
    {
      name: "Ashwani Pandey",
      role: "Product Manager",
      image: ashImg,
      bio: "From the first tender leaf to the final ladle, I ensure every cup of chai at Oli’s reflects uncompromising quality and authentic flavor. As a Tea Sommelier, I don’t just taste — I carefully craft each blend to perfection. At Oly’s Chai Ghar, perfection isn’t a goal; it’s our everyday promise."
    },
  ];

  return (
    <div className="bg-black min-h-screen pb-24">
      {/* Hero Section */}
      <div className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=2070"
            alt="Gym background"
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black to-black"></div>
        </div>
        <div className="relative z-10 text-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-black tracking-tighter text-white mb-6"
          >
            OUR STORY<span className="text-orange-500">.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto font-medium"
          >
            Founded on the principles of transparency, science, and raw performance.
          </motion.p>
        </div>
      </div>

      {/* Brand Info & Owner Section */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="inline-block bg-orange-500/10 text-orange-500 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest">
              The Visionary
            </div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-white leading-tight">
              ENGINEERED BY <br />
              <span className="text-orange-500">ATHLETES</span> FOR ATHLETES.
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              “Fitness Matters” – with these two words at our core we ‘United Nutrition India’ began our journey in 1998. With more than a decade of experience in fitness nutrition domain we strive to create an environment of health and fitness. Our products are available in India, Nepal, Bhutan, Sri Lanka, & UAE. Our goal is to provide you with the best of class products aimed at keeping you healthy and fit.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              Be it sports nutrition, general nutrition or clinical nutrition we have a wide range of products to best suit your nutrition needs to keeping you fit and healthy. People are investing in Properties/Shares/Gold and all other sources to Multifold their investments, we all should invest for our health and fitness also, because if we are not fit and healthy all other appreciations have no meanings. As the saying goes “health is wealth” you can enjoy your life to the fullest if you adapt a fit and healthy lifestyle. With these thoughts and our mission in mind we have the best of class offerings for everyone. Do check out our products and take a step into a fit and healthy life because after all “Fitness Matters”
            </p>
            <div className="grid grid-cols-2 gap-8 pt-8">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-white/5 rounded-2xl text-orange-500">
                  <Shield size={24} />
                </div>
                <span className="text-white font-bold text-sm uppercase tracking-widest">100% Pure</span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-white/5 rounded-2xl text-orange-500">
                  <Target size={24} />
                </div>
                <span className="text-white font-bold text-sm uppercase tracking-widest">Goal Driven</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden border border-white/10">
              <img
                src="/assets/images/owner.jpg"
                alt="John Smith - Founder"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1000";
                }}
              />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-orange-600 p-10 rounded-[2rem] hidden md:block">
              <p className="text-white font-black text-4xl tracking-tighter">20+</p>
              <p className="text-orange-100 text-xs font-bold uppercase tracking-widest">Years of Excellence</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-orange-500 mb-6">
                <Users size={32} />
              </div>
              <h3 className="text-xl font-black text-white uppercase tracking-tighter">Community First</h3>
              <p className="text-gray-500 text-sm">We believe in building a supportive environment for everyone on their fitness journey.</p>
            </div>
            <div className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-orange-500 mb-6">
                <Award size={32} />
              </div>
              <h3 className="text-xl font-black text-white uppercase tracking-tighter">Quality Assured</h3>
              <p className="text-gray-500 text-sm">Every batch is third-party tested to ensure the highest standards of purity and potency.</p>
            </div>
            <div className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-orange-500 mb-6">
                <Target size={32} />
              </div>
              <h3 className="text-xl font-black text-white uppercase tracking-tighter">Result Oriented</h3>
              <p className="text-gray-500 text-sm">Our formulas are designed to deliver measurable improvements in performance and recovery.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-orange-500 font-black text-xs uppercase tracking-widest mb-4 block">The Experts</span>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white">MEET OUR TEAM<span className="text-orange-500">.</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="aspect-[3/4] rounded-[2.5rem] overflow-hidden mb-6 border border-white/10 relative">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
              </div>
              <h4 className="text-2xl font-black text-white tracking-tighter mb-1">{member.name}</h4>
              <p className="text-orange-500 font-bold text-xs uppercase tracking-widest mb-4">{member.role}</p>
              <p className="text-gray-500 text-sm leading-relaxed">{member.bio}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
