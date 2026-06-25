import Image from "next/image";
import { FaRegArrowAltCircleUp } from "react-icons/fa";
import { FaRegArrowAltCircleDown } from "react-icons/fa";
const OBJECTS = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/OBJECTS.webp";
const announce = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/announce.webp";
const dots = "https://teksacademynewwebsite.s3.ap-south-1.amazonaws.com/assets/dots.webp";
export const metadata = {
  title: "Generative AI Interview Questions and Answers | Teks Academy",
  description:
    "Prepare for your Generative AI interview with top questions and expert answers. Get insights into AI concepts and strategies for success in AI-related roles.",
};
const interviewques = [
  {
    number: 1,
    id: 1,
    question: ["1. What is Generative AI?"],
    answer: [
      "Generative AI refers to algorithms that can create new content such as text, images, audio, or code based on training data."
    ]
  },
  {
    number: 2,
    id: 2,
    question: ["2. Name some common use cases of Generative AI."],
    answer: [
      "Use cases include text generation, image synthesis, music creation, code generation, chatbots, and content summarization."
    ]
  },
  {
    number: 3,
    id: 3,
    question: ["3. What is the difference between discriminative and generative models?"],
    answer: [
      "Discriminative models classify data, while generative models learn the data distribution and generate new data samples."
    ]
  },
  {
    number: 4,
    id: 4,
    question: ["4. Name popular generative models."],
    answer: [
      "GANs (Generative Adversarial Networks), VAEs (Variational Autoencoders), and Transformer-based models like GPT are popular."
    ]
  },
  {
    number: 5,
    id: 5,
    question: ["5. How is Generative AI used in real-world applications?"],
    answer: [
      "It's used in chatbots, design tools, AI writing assistants, game development, and drug discovery."
    ]
  },
  {
    number: 6,
    id: 6,
    question: ["6. What is a GAN?"],
    answer: [
      "A GAN consists of two neural networks—a generator and a discriminator—trained in opposition to create realistic outputs."
    ]
  },
  {
    number: 7,
    id: 7,
    question: ["7. What is a VAE?"],
    answer: [
      "A Variational Autoencoder is a generative model that compresses input into a latent space and reconstructs data from it probabilistically."
    ]
  },
  {
    number: 8,
    id: 8,
    question: ["8. What are transformers in AI?"],
    answer: [
      "Transformers are deep learning models based on self-attention mechanisms, widely used in NLP and generative models like GPT."
    ]
  },
  {
    number: 9,
    id: 9,
    question: ["9. What is attention in transformers?"],
    answer: [
      "Attention allows the model to focus on relevant parts of the input when generating output, improving context understanding."
    ]
  },
  {
    number: 10,
    id: 10,
    question: ["10. What is a diffusion model?"],
    answer: [
      "Diffusion models generate data by reversing a process that gradually adds noise to the data, used in tools like DALL•E 2 and Stable Diffusion."
    ]
  },
  {
    number: 11,
    id: 11,
    question: ["11. How does GPT work?"],
    answer: [
      "GPT uses transformer architecture and is trained to predict the next word in a sentence, enabling it to generate coherent text."
    ]
  },
  {
    number: 12,
    id: 12,
    question: ["12. What is prompt engineering?"],
    answer: [
      "Prompt engineering is crafting input queries to elicit desired outputs from a generative AI model."
    ]
  },
  {
    number: 13,
    id: 13,
    question: ["13. What is temperature in text generation?"],
    answer: [
      "Temperature controls randomness in predictions—lower values make output more predictable, higher values make it more diverse."
    ]
  },
  {
    number: 14,
    id: 14,
    question: ["14. What is top-k and top-p sampling?"],
    answer: [
      "These are techniques to control text generation. Top-k picks from top k likely words, while top-p selects from a dynamic list whose cumulative probability is p."
    ]
  },
  {
    number: 15,
    id: 15,
    question: ["15. How is bias handled in generative text models?"],
    answer: [
      "Bias is mitigated using fine-tuning, prompt filtering, or human feedback to improve model fairness."
    ]
  },
  {
    number: 16,
    id: 16,
    question: ["16. What are diffusion models used for?"],
    answer: [
      "Diffusion models are used to generate high-quality images, popular in models like DALL•E, Midjourney, and Stable Diffusion."
    ]
  },
  {
    number: 17,
    id: 17,
    question: ["17. How does Stable Diffusion work?"],
    answer: [
      "It starts with random noise and gradually refines the image using a learned denoising process guided by prompts."
    ]
  },
  {
    number: 18,
    id: 18,
    question: ["18. What is CLIP in image generation?"],
    answer: [
      "CLIP (Contrastive Language–Image Pretraining) links text and images, helping models understand prompts for image synthesis."
    ]
  },
  {
    number: 19,
    id: 19,
    question: ["19. How is image quality evaluated in generative models?"],
    answer: [
      "Using metrics like FID (Fréchet Inception Distance), IS (Inception Score), and human evaluations."
    ]
  },
  {
    number: 20,
    id: 20,
    question: ["20. What is style transfer?"],
    answer: [
      "Style transfer combines the content of one image with the style of another using neural networks."
    ]
  },
    {
      number: 21,
      id: 21,
      question: ["21. What is fine-tuning in Generative AI?"],
      answer: [
        "Fine-tuning involves training a pre-trained model on specific data to make it better suited for a particular task."
      ]
    },
    {
      number: 22,
      id: 22,
      question: ["22. What is transfer learning?"],
      answer: [
        "Transfer learning reuses a pre-trained model’s knowledge for a new but related task, saving time and resources."
      ]
    },
    {
      number: 23,
      id: 23,
      question: ["23. What are common datasets used in generative AI training?"],
      answer: [
        "Common datasets include COCO, ImageNet, C4 (for text), LAION, and Common Crawl."
      ]
    },
    {
      number: 24,
      id: 24,
      question: ["24. What is tokenization?"],
      answer: [
        "Tokenization is the process of converting text into smaller units (tokens) that a model can understand and process."
      ]
    },
    {
      number: 25,
      id: 25,
      question: ["25. What is a latent space?"],
      answer: [
        "Latent space is a compressed representation of data where similar inputs are close together, used in VAEs and GANs."
      ]
    },
    {
      number: 26,
      id: 26,
      question: ["26. What are the ethical concerns with Generative AI?"],
      answer: [
        "Concerns include deepfakes, misinformation, copyright issues, and reinforcing biases."
      ]
    },
    {
      number: 27,
      id: 27,
      question: ["27. How can misuse of generative AI be prevented?"],
      answer: [
        "By implementing usage policies, content filters, watermarking, and human review."
      ]
    },
    {
      number: 28,
      id: 28,
      question: ["28. What is deepfake technology?"],
      answer: [
        "Deepfakes use AI to create hyper-realistic fake audio or video, often misused for misinformation."
      ]
    },
    {
      number: 29,
      id: 29,
      question: ["29. What is content moderation in AI?"],
      answer: [
        "It involves detecting and filtering harmful, biased, or offensive outputs before reaching users."
      ]
    },
    {
      number: 30,
      id: 30,
      question: ["30. How do you ensure responsible AI development?"],
      answer: [
        "By following ethical guidelines, performing bias audits, ensuring transparency, and involving diverse perspectives in development."
      ]
    },
    {
      number: 31,
      id: 31,
      question: ["31. What is BLEU score?"],
      answer: [
        "BLEU evaluates the quality of machine-generated text by comparing it to reference text, commonly used in translation tasks."
      ]
    },
    {
      number: 32,
      id: 32,
      question: ["32. What is FID score in image generation?"],
      answer: [
        "FID measures the similarity between generated images and real images, with lower scores indicating better quality."
      ]
    },
    {
      number: 33,
      id: 33,
      question: ["33. What is human-in-the-loop evaluation?"],
      answer: [
        "It's when humans assist in evaluating, correcting, or training AI to ensure higher quality results."
      ]
    },
    {
      number: 34,
      id: 34,
      question: ["34. Why is perplexity used in NLP models?"],
      answer: [
        "Perplexity measures how well a model predicts text; lower perplexity indicates better performance."
      ]
    },
    {
      number: 35,
      id: 35,
      question: ["35. What does zero-shot learning mean in generative models?"],
      answer: [
        "Zero-shot learning allows the model to perform tasks it wasn’t explicitly trained on by understanding the prompt context."
      ]
    },
    {
      number: 36,
      id: 36,
      question: ["36. How is Generative AI used in customer service?"],
      answer: [
        "It powers chatbots, virtual assistants, and automated responses that enhance user engagement and reduce support costs."
      ]
    },
    {
      number: 37,
      id: 37,
      question: ["37. What are AI copilots?"],
      answer: [
        "Copilots are AI tools that assist users in tasks like coding, writing, or designing by suggesting content in real time."
      ]
    },
    {
      number: 38,
      id: 38,
      question: ["38. How does generative AI help in marketing?"],
      answer: [
        "It creates copy, ad creatives, and campaign ideas, and personalizes content for different audiences."
      ]
    },
    {
      number: 39,
      id: 39,
      question: ["39. How is Generative AI used in education?"],
      answer: [
        "It creates interactive learning materials, explains complex topics, and personalizes tutoring experiences."
      ]
    },
    {
      number: 40,
      id: 40,
      question: ["40. How can businesses integrate Generative AI into their workflow?"],
      answer: [
        "Through APIs, SaaS tools, or fine-tuned models embedded into CRMs, CMSs, and productivity platforms."
      ]
    },
    {
      number: 41,
      id: 41,
      question: ["41. What skills are important for a generative AI professional?"],
      answer: [
        "Strong foundation in machine learning, deep learning, programming (Python), NLP, and creativity."
      ]
    },
    {
      number: 42,
      id: 42,
      question: ["42. What programming languages are used in generative AI?"],
      answer: [
        "Python is most common, often used with libraries like PyTorch, TensorFlow, and Hugging Face Transformers."
      ]
    },
    {
      number: 43,
      id: 43,
      question: ["43. What is Hugging Face?"],
      answer: [
        "Hugging Face is an open-source platform offering pre-trained models and tools for working with transformers and generative AI."
      ]
    },
    {
      number: 44,
      id: 44,
      question: ["44. What is LangChain?"],
      answer: [
        "LangChain is a framework for building applications powered by large language models (LLMs), with focus on chaining prompts and memory."
      ]
    },
    {
      number: 45,
      id: 45,
      question: ["45. What certifications or courses are useful for Generative AI?"],
      answer: [
        "Courses on Coursera, edX, and platforms like DeepLearning.AI, as well as certifications in NLP, GANs, and prompt engineering."
      ]
    },
    {
      number: 46,
      id: 46,
      question: ["46. Tell us about a project where you used Generative AI."],
      answer: [
        "(Example: Built a chatbot using GPT-3 API for a product Q&A bot to reduce customer support load.)"
      ]
    },
    {
      number: 47,
      id: 47,
      question: ["47. What challenges have you faced in working with generative models?"],
      answer: [
        "Challenges include managing hallucination, model bias, output unpredictability, and high computational cost."
      ]
    },
    {
      number: 48,
      id: 48,
      question: ["48. How do you debug an AI model producing incorrect outputs?"],
      answer: [
        "Analyze the input, check tokenization, examine model weights, and verify the prompt or training data quality."
      ]
    },
    {
      number: 49,
      id: 49,
      question: ["49. How would you explain Generative AI to a non-technical person?"],
      answer: [
        "It’s like teaching a computer to create content—like writing a story or drawing a picture—based on what it’s learned."
      ]
    },
    {
      number: 50,
      id: 50,
      question: ["50. Where do you see your career in Generative AI going?"],
      answer: [
        "Growing into advanced AI product development, contributing to ethical AI practices, and building real-world applications that empower users."
      ]
    }
  ];
  
export default function genAI  ()  {
 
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

