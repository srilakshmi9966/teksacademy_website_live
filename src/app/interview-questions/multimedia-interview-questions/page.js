import Image from "next/image";
import { FaRegArrowAltCircleUp } from "react-icons/fa";
import { FaRegArrowAltCircleDown } from "react-icons/fa";
const OBJECTS = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/OBJECTS.webp";
const announce = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/announce.webp";
const dots = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/dots.webp";
export const metadata = {
  title: "Multimedia Interview Questions and Answers | Teks Academy",
  description:
    "Get ready for your Multimedia interview with questions and expert answers. Master the skills needed to succeed in multimedia roles with clear explanations.",
};
const interviewques = [
  {
    id: 1,
    question: ["1. What is the use of layers in Adobe Photoshop?"],
    answer: [
      "Layers allow you to separate different elements of an image project, making it easier to edit and manage individual components without affecting others."
    ]
  },
  {
    id: 2,
    question: ["2. What is the difference between Masking and Clipping Mask in Photoshop?"],
    answer: [
      "Masking hides parts of an image using a layer mask, while clipping mask uses the content of one layer to mask the layers above it."
    ]
  },
  {
    id: 3,
    question: ["3. What does the Shape Builder Tool do in Illustrator?"],
    answer: [
      "The Shape Builder Tool lets you combine, edit, and delete overlapping shapes directly in the workspace."
    ]
  },
  {
    id: 4,
    question: ["4. What is the use of Pathfinder in Adobe Illustrator?"],
    answer: [
      "Pathfinder is used to combine multiple objects into new shapes by using operations like unite, intersect, exclude, etc."
    ]
  },
  {
    id: 5,
    question: ["5. What is a Master Page in Adobe InDesign?"],
    answer: [
      "A Master Page acts as a template for other pages, allowing repeated elements like headers, footers, and page numbers to be consistently applied."
    ]
  },
  {
    id: 6,
    question: ["6. What is PowerClip in CorelDraw?"],
    answer: [
      "PowerClip allows you to place objects inside a container object for masking and creative effects."
    ]
  },
  {
    id: 7,
    question: ["7. What is the difference between shape tween and motion tween?"],
    answer: [
      "Shape tween morphs one shape into another, while motion tween moves objects from one position to another across the timeline."
    ]
  },
  {
    id: 8,
    question: ["8. What is UVW Mapping in 3ds Max?"],
    answer: [
      "UVW Mapping is the process of projecting a 2D texture onto a 3D model's surface for accurate texturing."
    ]
  },
  {
    id: 9,
    question: ["9. What are Blend Shapes in Maya?"],
    answer: [
      "Blend Shapes allow you to create and animate complex deformations by interpolating between different shapes of a mesh."
    ]
  },
  {
    id: 10,
    question: ["10. What is the use of Adobe Premiere's Multi-cam editing feature?"],
    answer: [
      "Multi-cam editing lets you edit footage from multiple camera angles efficiently by switching between them in real-time."
    ]
  },
  {
    id: 11,
    question: ["11. What is Motion Blur in After Effects?"],
    answer: [
      "Motion Blur simulates the blur caused by rapid movement in animations, making transitions appear smoother and more realistic."
    ]
  },
  {
    id: 12,
    question: ["12. What is keyframing in animation?"],
    answer: [
      "Keyframing is a technique used to define motion or transformation of objects at specific points in time during an animation."
    ]
  },
  {
    id: 13,
    question: ["13. What is rigging in 3D animation?"],
    answer: [
      "Rigging is the process of creating a skeleton for a 3D model so it can be posed and animated."
    ]
  },
  {
    id: 14,
    question: ["14. What is the use of the Pen Tool in design software?"],
    answer: [
      "The Pen Tool allows you to draw precise paths and shapes by placing anchor points and curves."
    ]
  },
  {
    id: 15,
    question: ["15. What is vector art?"],
    answer: [
      "Vector art is made of paths defined by mathematical expressions, allowing for infinite scalability without quality loss."
    ]
  },
  {
    id: 16,
    question: ["16. What is DPI and why is it important in design?"],
    answer: [
      "DPI stands for Dots Per Inch and it determines the print quality of an image. Higher DPI results in better clarity."
    ]
  },
  {
    id: 17,
    question: ["17. What is the difference between raster and vector images?"],
    answer: [
      "Raster images are made of pixels and lose quality when scaled, while vector images use paths and can be scaled without loss."
    ]
  },
  {
    id: 18,
    question: ["18. What is color grading?"],
    answer: [
      "Color grading is the process of enhancing or altering the color of a video or image to achieve a particular look or mood."
    ]
  },
  {
    id: 19,
    question: ["19. What are bezier curves?"],
    answer: [
      "Bezier curves are parametric curves used in vector design to create smooth and scalable shapes."
    ]
  },
  {
    id: 20,
    question: ["20. What is wireframing in design?"],
    answer: [
      "Wireframing is a visual guide used to represent the skeletal framework of a digital product or website layout."
    ]
  },
  {
    id: 21,
    question: ["21. What is kerning in typography?"],
    answer: [
      "Kerning is the adjustment of space between individual characters to improve visual appearance and readability."
    ]
  },
  {
    id: 22,
    question: ["22. What is a storyboard in animation?"],
    answer: [
      "A storyboard is a sequence of illustrations that represent the shots planned for an animation or film."
    ]
  },
  {
    id: 23,
    question: ["23. What is parallax scrolling?"],
    answer: [
      "Parallax scrolling is a technique where background images move slower than foreground images to create depth in a 2D environment."
    ]
  },
  {
    id: 24,
    question: ["24. What is a sprite sheet?"],
    answer: [
      "A sprite sheet is a collection of multiple images or frames bundled into one image used for animation in games or web design."
    ]
  },
  {
    id: 25,
    question: ["25. What is onion skinning in animation?"],
    answer: [
      "Onion skinning lets animators see previous and next frames as transparent overlays to aid in creating smooth transitions."
    ]
  },
  {
    id: 26,
    question: ["26. What is the difference between 2D and 3D animation?"],
    answer: [
      "2D animation uses flat graphics and only involves two dimensions, while 3D animation creates depth and volume using models and environments."
    ]
  },
  {
    id: 27,
    question: ["27. What are smart objects in Photoshop?"],
    answer: [
      "Smart Objects preserve an image’s source content, allowing for non-destructive editing and transformations."
    ]
  },
  {
    id: 28,
    question: ["28. What is the use of puppet tool in After Effects?"],
    answer: [
      "The Puppet Tool lets you add and animate deformation points to bring static images to life."
    ]
  },
  {
    id: 29,
    question: ["29. What is a timeline in animation software?"],
    answer: [
      "The timeline is where you manage and control keyframes, timing, and layers of an animation."
    ]
  },
  {
    id: 30,
    question: ["30. What is the golden ratio in design?"],
    answer: [
      "The golden ratio is a mathematical ratio used to create aesthetically pleasing compositions and layouts."
    ]
  },
  {
    id: 31,
    question: ["31. What is white balance in video editing?"],
    answer: [
      "White balance corrects color temperatures in videos to ensure whites appear neutral and true to life."
    ]
  },
  {
    id: 32,
    question: ["32. What is chroma keying?"],
    answer: [
      "Chroma keying removes a specific color, usually green or blue, allowing you to replace backgrounds in video production."
    ]
  },
  {
    id: 33,
    question: ["33. What is aspect ratio?"],
    answer: [
      "Aspect ratio is the proportional relationship between a video's width and height, commonly expressed as 16:9, 4:3, etc."
    ]
  },
  {
    id: 34,
    question: ["34. What is a mood board?"],
    answer: [
      "A mood board is a collage of images, colors, and typography used to visually convey the style and feeling of a project."
    ]
  },
  {
    id: 35,
    question: ["35. What is the difference between CMYK and RGB color modes?"],
    answer: [
      "CMYK is used for printing (Cyan, Magenta, Yellow, Black), while RGB (Red, Green, Blue) is used for digital screens."
    ]
  },
  {
    id: 36,
    question: ["36. What is retouching in Photoshop?"],
    answer: [
      "Retouching involves enhancing or correcting images, often used in portrait editing to remove blemishes and improve skin tones."
    ]
  },
  {
    id: 37,
    question: ["37. What is the purpose of the liquify tool in Photoshop?"],
    answer: [
      "The liquify tool allows you to push, pull, rotate, reflect, pucker, and bloat image pixels for creative distortion."
    ]
  },
  {
    id: 38,
    question: ["38. What is a thumbnail sketch?"],
    answer: [
      "A thumbnail sketch is a small, rough drawing used to explore layout and composition ideas quickly before full execution."
    ]
  },
  {
    id: 39,
    question: ["39. What is a gradient mesh in Illustrator?"],
    answer: [
      "Gradient Mesh allows you to create smooth gradients that follow the contour of a shape, enabling realistic shading and depth."
    ]
  },
  {
    id: 40,
    question: ["40. What is bounce light in 3D rendering?"],
    answer: [
      "Bounce light is indirect light that reflects off surfaces and affects the overall lighting and realism in a scene."
    ]
  },
  {
    id: 41,
    question: ["41. What is a loop in animation?"],
    answer: [
      "An animation loop is a seamless repeating motion cycle that can run indefinitely without visible start or end."
    ]
  },
  {
    id: 42,
    question: ["42. What is the purpose of easing in animation?"],
    answer: [
      "Easing adjusts the speed of an animation for more natural motion, such as accelerating or decelerating movement."
    ]
  },
  {
    id: 43,
    question: ["43. What is cel animation?"],
    answer: [
      "Cel animation is a traditional animation technique where each frame is drawn by hand on transparent sheets (cels)."
    ]
  },
  {
    id: 44,
    question: ["44. What is a null object in After Effects?"],
    answer: [
      "A null object is an invisible layer used to control other layers through parenting or animation linking."
    ]
  },
  {
    id: 45,
    question: ["45. What is precomposing in After Effects?"],
    answer: [
      "Precomposing groups multiple layers into a single composition, making it easier to manage and animate complex scenes."
    ]
  },
  {
    id: 46,
    question: ["46. What is render pass in 3D animation?"],
    answer: [
      "Render passes are separate outputs like shadows, reflections, and lighting that can be composited later for more control."
    ]
  },
  {
    id: 47,
    question: ["47. What is global illumination in rendering?"],
    answer: [
      "Global illumination simulates realistic lighting by calculating how light bounces off surfaces in a 3D scene."
    ]
  },
  {
    id: 48,
    question: ["48. What is motion tracking?"],
    answer: [
      "Motion tracking allows you to track the movement of an object in video and apply effects or text that follow its motion."
    ]
  },
  {
    id: 49,
    question: ["49. What is the difference between a logo and a symbol?"],
    answer: [
      "A logo is a full brand identifier, including text and visuals, while a symbol is an icon-only representation of the brand."
    ]
  },
  {
    id: 50,
    question: ["50. What is vector masking in Photoshop?"],
    answer: [
      "Vector masking uses vector shapes as masks, enabling clean, scalable, and non-destructive hiding of image areas."
    ]
  }
];

export default function multiMedia () {
 return (
          <div className="">
            <div className="flex px-6 lg:px-5 py-8 lg:pt-10">
              <div className="lg:w-[80%]">
                <div className="flex flex-col gap-y-4 lg:gap-y-4 xl:gap-y-5 ">
        {interviewques.map((item) => (
          <details
            key={item.id}
            className="group mb-2 border-t border-[#e0d8d3] rounded-xl shadow-md overflow-hidden main_container"
          >
            <summary className="w-full flex justify-between items-center py-3 px-4 text-sm lg:text-base xl:text-lg font-medium text-left bg-[#f2eae5] hover:bg-[#f2eae5] cursor-pointer transition-colors duration-300 ease-in-out">
              {item.question}
              <span className="text-2xl font-light group-open:hidden">
               <FaRegArrowAltCircleUp />
              </span>
              <span className="text-2xl font-light hidden group-open:inline">
                <FaRegArrowAltCircleDown  />
              </span>
            </summary>
       
            <div className="px-6 transition-all duration-1000 ease-in-out
              opacity-0 scale-95 -translate-y- blur-0
              group-open:opacity-100 group-open:scale-100
              group-open:translate-y-0.5 group-open:blur-none
              transform-gpu will-change-transform py-2   text-gray-700 bg-[#F9F5F2] rounded-b-xl border-b border-[#e0d8d3] text-sm lg:text-base xl:text-lg space-y-2
              "
            >
              {item.answer.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
          </details>
        ))}
                </div>
              </div>
              <div className="hidden w-[30%] lg:flex flex-col justify-between">
                <div className="w-full flex justify-center">
                  <Image width={400} height={100} src={OBJECTS} alt=" FAQ object image" className="w-5/6 h-auto" />
                </div>
                <div className="w-full flex justify-center">
                 <Image width={400} height={100} src={announce} alt="FAQ announce image" className="w-5/6 h-auto" />
                </div>
                <div className="w-full flex justify-center">
                   <Image width={400} height={100} src={dots} alt="FAQ dots design" className="w-5/6 h-auto" />
                </div>
              </div>
            </div>
          </div>
        );
      };
  
