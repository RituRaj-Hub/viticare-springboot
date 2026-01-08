import { motion } from 'framer-motion';
import { FaHeart } from 'react-icons/fa';

const EditorialSection = () => {
  return (
    <section className="bg-white py-16 lg:py-24 relative overflow-hidden border-t border-gray-100">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header - Top Section */}
        <div className="flex justify-between items-start mb-16">
          {/* Logo - Top Left */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
              <FaHeart className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-xs text-grey font-normal tracking-wide">VitiCare</span>
              <span className="text-xl lg:text-2xl font-heading font-bold text-text uppercase tracking-tight">Healing Foundation</span>
            </div>
          </div>

          {/* Metadata - Top Right */}
          <div className="text-right">
            <div className="text-xs text-grey font-normal tracking-wider uppercase mb-2">Annual Report</div>
            <div className="flex flex-col items-end leading-none">
              <span className="text-3xl lg:text-4xl font-heading font-bold text-text">2024</span>
              <span className="text-3xl lg:text-4xl font-heading font-bold text-text">2025</span>
            </div>
          </div>
        </div>

        {/* Main Collage Section */}
        <div className="relative min-h-[700px] lg:min-h-[900px]">
          {/* Subtitle Text - Upper Left */}
          <div className="absolute top-8 left-0 z-20">
            <p className="text-sm lg:text-base text-grey font-normal leading-tight">
              Healing by
              <br />
              investing in community
            </p>
          </div>

          {/* Large Block Letters - HEALING with exact reference layout */}
          <div className="relative mt-40 lg:mt-48">
             {/* Exact Layout Structure:
                       N (one step right)
             H  E        I     G
                     A  L (one step left)
             */}
             <div className="relative z-10">
               {/* Row 1: N (centered at top, one step right) */}
               <div className="flex justify-center mb-2 lg:mb-3 relative">
                 {/* Spacer to shift N one step right */}
                 <div className="w-32 h-32 lg:w-44 lg:h-44"></div>
                 {/* N - Teal/Blue */}
                 <div className="w-32 h-32 lg:w-44 lg:h-44 bg-[#00BCD4] flex items-center justify-center">
                   <span className="text-8xl lg:text-9xl font-heading font-black text-white leading-none">N</span>
                 </div>
               </div>
 
               {/* Row 2: H, E, G (with space between E and I, G touches right edge) */}
               <div className="flex gap-2 lg:gap-3 mb-0 relative">
                 {/* H - Green */}
                 <div className="w-32 h-32 lg:w-44 lg:h-44 bg-secondary flex items-center justify-center">
                   <span className="text-8xl lg:text-9xl font-heading font-black text-white leading-none">H</span>
                 </div>
                 {/* E - Teal/Blue */}
                 <div className="w-32 h-32 lg:w-44 lg:h-44 bg-[#00BCD4] flex items-center justify-center relative">
                   <span className="text-8xl lg:text-9xl font-heading font-black text-white leading-none">E</span>
                 </div>
               </div>
               {/* I - Yellow (positioned absolutely just above L) */}
               {/* Position: after H (w-32 + gap), E (w-32 + gap), spacer (w-32 + gap), then A (w-32) = L position */}
               <div className="absolute top-[136px] lg:top-[188px] left-[calc(8rem+0.5rem+8rem+0.5rem+8rem+0.5rem+8rem)] lg:left-[calc(11rem+0.75rem+11rem+0.75rem+11rem+0.75rem+11rem)] w-32 h-32 lg:w-44 lg:h-44 bg-[#FFC107] flex items-center justify-center">
                 <span className="text-8xl lg:text-9xl font-heading font-black text-white leading-none">I</span>
               </div>
               {/* G - Red/Magenta (positioned absolutely to touch right edge) */}
               <div className="absolute top-[136px] lg:top-[188px] right-0 w-32 h-32 lg:w-44 lg:h-44 bg-[#E91E63] flex items-center justify-center">
                 <span className="text-8xl lg:text-9xl font-heading font-black text-white leading-none">G</span>
               </div>
 
               {/* Row 3: A, L (positioned between E and I) */}
               <div className="flex gap-2 lg:gap-3 relative">
                 {/* Spacers to align with H and E (2 boxes) */}
                 <div className="w-32 h-32 lg:w-44 lg:h-44"></div>
                 <div className="w-32 h-32 lg:w-44 lg:h-44"></div>
                 {/* A - Orange (positioned between E and I, behind/left of L) */}
                 <div className="w-32 h-32 lg:w-44 lg:h-44 bg-primary flex items-center justify-center">
                   <span className="text-8xl lg:text-9xl font-heading font-black text-white leading-none">A</span>
                 </div>
                 {/* L - Green (positioned between E and I, to the right of A) */}
                 <div className="w-32 h-32 lg:w-44 lg:h-44 bg-secondary flex items-center justify-center">
                   <span className="text-8xl lg:text-9xl font-heading font-black text-white leading-none">L</span>
                 </div>
               </div>
             </div>
          </div>

          {/* LA Block Letters - Bottom Right */}
          <div className="absolute bottom-12 lg:bottom-16 right-0 flex gap-2 lg:gap-3 z-10">
            {/* L - Green */}
            <div className="w-32 h-32 lg:w-44 lg:h-44 bg-secondary flex items-center justify-center">
              <span className="text-8xl lg:text-9xl font-heading font-black text-white leading-none">L</span>
            </div>
            {/* A - Green */}
            <div className="w-32 h-32 lg:w-44 lg:h-44 bg-secondary flex items-center justify-center">
              <span className="text-8xl lg:text-9xl font-heading font-black text-white leading-none">A</span>
            </div>
          </div>

          {/* Black and White Images - Positioned to overlap with letters exactly as reference */}
          <div className="absolute inset-0 pointer-events-none z-0">
            {/* Image 1 - Upper Left (Flower/Daisy) - Above H */}
            <div className="absolute top-0 left-0 w-40 h-40 lg:w-52 lg:h-52 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=300&q=80&auto=format&fit=crop"
                alt=""
                className="w-full h-full object-cover grayscale"
              />
            </div>

            {/* Image 2 - Mid Left (Woman) - Left of H and E, overlapping */}
            <div className="absolute top-44 left-2 w-44 h-60 lg:w-56 lg:h-72 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80&auto=format&fit=crop"
                alt=""
                className="w-full h-full object-cover grayscale"
              />
            </div>

            {/* Image 3 - Upper Middle (Woman) - Above I and N */}
            <div className="absolute top-16 left-80 lg:left-[420px] w-40 h-52 lg:w-52 lg:h-64 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&q=80&auto=format&fit=crop"
                alt=""
                className="w-full h-full object-cover grayscale"
              />
            </div>

            {/* Image 4 - Upper Right (Children) - Above G */}
            <div className="absolute top-0 right-44 lg:right-56 w-48 h-44 lg:w-60 lg:h-52 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=300&q=80&auto=format&fit=crop"
                alt=""
                className="w-full h-full object-cover grayscale"
              />
            </div>

            {/* Image 5 - Lower Middle (Woman with pet) - Below I and N */}
            <div className="absolute top-[352px] lg:top-[400px] left-80 lg:left-[420px] w-40 h-52 lg:w-52 lg:h-64 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&q=80&auto=format&fit=crop"
                alt=""
                className="w-full h-full object-cover grayscale"
              />
            </div>

            {/* Image 6 - Lower Right (Nature/Landscape) - Above LA */}
            <div className="absolute bottom-44 right-0 w-52 h-40 lg:w-64 lg:h-48 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&q=80&auto=format&fit=crop"
                alt=""
                className="w-full h-full object-cover grayscale"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EditorialSection;

