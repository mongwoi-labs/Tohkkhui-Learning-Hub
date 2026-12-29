'use strict';
(() => {
  const catalog = window.TOHKHHUI_CATALOG;
  const id = 'ai-learning';
  const shared = {
    "AI literacy": ["r0347", "r0902"],
    "AI foundations": ["r1197", "free-library-20261128-87", "free-library-20261128-200", "free-library-20261128-201", "free-library-20261128-230"],
    "Math and Python": ["free-library-20261128-95", "free-library-20261128-96", "free-library-20261128-97", "free-library-20261128-98", "r0919", "r0507", "free-library-20261128-49", "r0815", "r0484", "r0497", "r0495"],
    "Machine learning": ["r0440", "r0831", "free-library-20261128-133", "free-library-20261128-134", "free-library-20261128-135", "free-library-20261128-136", "r0437"],
    "Data and evaluation": ["free-library-20261128-47", "free-library-20261128-137", "free-library-20261128-138", "r1204"],
    "Deep learning": ["r0346", "r0450", "r0458", "r2350", "free-library-20261128-28", "r0438", "free-library-20261128-139", "free-library-20261128-140", "free-library-20261128-141", "free-library-20261128-191"],
    "Generative AI and prompting": ["r0360", "r2303", "r0806"],
    "Language and transformers": ["free-library-20261128-8", "free-library-20261128-9", "free-library-20261128-26", "free-library-20261128-46", "free-library-20261128-142", "free-library-20261128-243", "free-library-20261128-246"],
    "Fine-tuning and alignment": ["free-library-20261128-244"],
    "Agents and MCP": ["r0805", "r3329", "r0825", "free-library-20261128-10", "free-library-20261128-205", "free-library-20261128-27", "r3276", "r0829", "free-library-20261128-91", "free-library-20261128-92", "free-library-20261128-93", "free-library-20261128-94", "free-library-20261128-143", "free-library-20261128-144", "free-library-20261128-146", "free-library-20261128-147", "free-library-20261128-193", "free-library-20261128-194", "free-library-20261128-206", "r0906", "free-library-20261128-245"],
    "Retrieval and embeddings": ["free-library-20261128-145"],
    "Vision, audio and multimodal AI": ["free-library-20261128-88", "free-library-20261128-89", "free-library-20261128-173", "free-library-20261128-192", "free-library-20261128-203"],
    "Reinforcement learning and robotics": ["free-library-20261128-90", "free-library-20261128-202"],
    "Deployment and MLOps": ["free-library-20261128-172"],
    "Responsible AI": ["r0422"],
    "Projects and research": ["r2316", "free-library-20261128-152", "free-library-20261128-204", "free-library-20261128-207"],
  };
  // Title, provider URL, learning outcome and library format.
  const additions = {
    "AI literacy": [
      ["Anthropic · Claude 101", "https://academy.claude.com/courses/claude-101", "Learn to write prompts, organize chats and check answers. Free Claude account, 2.5 hours. Finish the quiz for a completion badge.", "Course"],
      ["Anthropic · AI Fluency Framework and Foundations", "https://academy.claude.com/courses/ai-fluency-framework-foundations", "Practice delegation, description, discernment and diligence. Four hours, with a completion badge after assessment.", "Course"],
      ["Anthropic · AI Fluency for Students", "https://academy.claude.com/courses/ai-fluency-for-students", "Use AI to study a difficult topic while protecting your own reasoning and academic integrity.", "Course"],
      ["Anthropic · AI Fluency for Educators", "https://academy.claude.com/courses/ai-fluency-for-educators", "Design an assignment and communicate how students may use AI.", "Course"],
      ["Anthropic · AI Fluency for Nonprofits", "https://academy.claude.com/courses/ai-fluency-for-nonprofits", "Identify tasks for AI assistance and decide where people need to review the result.", "Course"],
      ["IBM SkillsBuild · Artificial Intelligence Fundamentals", "https://www.credly.com/org/ibm-skillsbuild/badge/artificial-intelligence-fundamentals", "Use the learner links under Earning Criteria to enroll with IBM. Finish the courses, simulations and assessments for a free digital credential.", "Course"],
      ["IBM SkillsBuild · AI Literacy", "https://www.credly.com/org/ibm-skillsbuild/badge/ai-literacy", "Read the badge requirements and follow IBM SkillsBuild to study AI capabilities, limits and ethics.", "Course"],
      ["OpenAI · Teaching with AI", "https://openai.com/index/teaching-with-ai/", "Explore classroom examples and adapt a prompt for a lesson plan.", "Research & essays"],
    ],
    "AI foundations": [
      ["Microsoft · AI for Beginners", "https://microsoft.github.io/AI-For-Beginners/", "Follow a 12-week curriculum covering symbolic reasoning, neural networks and perception.", "Course"],
      ["Stanford CS221 · Artificial Intelligence Principles", "https://stanford-cs221.github.io/autumn2026/", "Use the public course schedule to study search, constraints and decision making.", "Course"],
      ["Berkeley CS188 · Introduction to Artificial Intelligence", "https://inst.eecs.berkeley.edu/~cs188/textbook/", "Read about search, planning, probabilistic inference and learning.", "Book"],
    ],
    "Math and Python": [
      ["Mathematics for Machine Learning", "https://mml-book.github.io/", "Study vectors, matrix decompositions and probability with the free online textbook and exercises.", "Book"],
      ["Deep Learning · Linear Algebra", "https://www.deeplearningbook.org/contents/linear_algebra.html", "Review tensors, eigenvectors and matrix operations before training networks.", "Book chapter"],
    ],
    "Machine learning": [
      ["Google · Introduction to Machine Learning", "https://developers.google.com/machine-learning/intro-to-ml", "Distinguish regression, classification and generative modeling before starting a project.", "Course"],
      ["Google · Problem Framing", "https://developers.google.com/machine-learning/problem-framing", "Turn a real need into a prediction target and choose a success measure.", "Course"],
      ["Google · Decision Forests", "https://developers.google.com/machine-learning/decision-forests", "Trace a decision tree and compare bagging with boosting.", "Course"],
      ["Google · Clustering", "https://developers.google.com/machine-learning/clustering", "Select a similarity measure and investigate groups in unlabeled data.", "Course"],
      ["Google · Recommendation Systems", "https://developers.google.com/machine-learning/recommendation", "Compare candidate generation, scoring and ranking.", "Course"],
      ["Microsoft · Machine Learning for Beginners", "https://microsoft.github.io/ML-For-Beginners/", "Practice classical models in Python or R with a structured 12-week curriculum.", "Course"],
      ["DataTalks.Club · Machine Learning Zoomcamp", "https://github.com/DataTalksClub/machine-learning-zoomcamp", "Work through the public self-study materials from regression to serving a model.", "Course"],
      ["Stanford CS229 · Machine Learning", "https://cs229.stanford.edu/", "Use public notes on optimization, generalization and statistical learning.", "Course"],
      ["MIT 6.036 · Introduction to Machine Learning", "https://ocw.mit.edu/courses/6-036-introduction-to-machine-learning-fall-2020/", "Work through MIT OpenCourseWare notes and exercises on linear models and neural networks.", "Course"],
      ["Inria · Machine Learning in Python with scikit-learn", "https://inria.github.io/scikit-learn-mooc/", "Work through notebooks on pipelines, cross-validation and tuning.", "Course"],
      ["Open Machine Learning Course", "https://mlcourse.ai/book/index.html", "Study practical feature engineering, ensembles and model validation with notebooks.", "Course"],
      ["Kaggle · Intro to Machine Learning", "https://www.kaggle.com/learn/intro-to-machine-learning", "Train and validate a first decision tree. Sign in to submit exercises.", "Course"],
      ["Kaggle · Intermediate Machine Learning", "https://www.kaggle.com/learn/intermediate-machine-learning", "Handle missing values, categorical data and leakage in a pipeline.", "Course"],
    ],
    "Data and evaluation": [
      ["Google · Numerical Data", "https://developers.google.com/machine-learning/crash-course/numerical-data", "Inspect distributions and choose scaling or binning for numeric inputs.", "Course lesson"],
      ["Google · Classification", "https://developers.google.com/machine-learning/crash-course/classification", "Compare thresholds with precision, recall and confusion matrices.", "Course lesson"],
      ["Kaggle · Feature Engineering", "https://www.kaggle.com/learn/feature-engineering", "Build and test new features with notebook exercises.", "Course"],
      ["Kaggle · Machine Learning Explainability", "https://www.kaggle.com/learn/machine-learning-explainability", "Use permutation importance and SHAP to inspect model behavior.", "Course"],
      ["Kaggle · Time Series", "https://www.kaggle.com/learn/time-series", "Build forecasts with lag features and time-aware splits.", "Course"],
      ["Hugging Face · Evaluate", "https://huggingface.co/docs/evaluate/index", "Implement reusable evaluation metrics for model comparisons.", "Documentation"],
    ],
    "Deep learning": [
      ["Google · Neural Networks", "https://developers.google.com/machine-learning/crash-course/neural-networks", "Trace activations and train a small network in interactive exercises.", "Course lesson"],
      ["Andrej Karpathy · Neural Networks Zero to Hero", "https://github.com/karpathy/nn-zero-to-hero", "Build automatic differentiation and language models from scratch with lesson notebooks.", "Course"],
      ["Stanford CS230 · Deep Learning", "https://cs230.stanford.edu/", "Explore public lecture notes and practical project guidance.", "Course"],
      ["MIT 6.S191 · Introduction to Deep Learning", "https://introtodeeplearning.com/", "Explore lectures and labs on neural architectures and generative models.", "Course"],
      ["Deep Learning Systems", "https://dlsyscourse.org/", "Implement the components of a neural network framework, from gradients to hardware acceleration.", "Course"],
      ["Understanding Deep Learning · Simon Prince", "https://udlbook.github.io/udlbook/", "Read the online book and run accompanying notebooks to explore training dynamics.", "Book"],
      ["Michael Nielsen · Neural Networks and Deep Learning", "https://neuralnetworksanddeeplearning.com/", "Build intuition for backpropagation using handwritten digit recognition.", "Book"],
      ["PyTorch · Learn the Basics", "https://docs.pytorch.org/tutorials/beginner/basics/intro.html", "Load data, train a classifier and save weights in a beginner workflow.", "Practice"],
      ["Keras · Code Examples", "https://keras.io/examples/", "Adapt runnable examples for vision, language and structured data.", "Practice"],
    ],
    "Generative AI and prompting": [
      ["Anthropic · Claude Code in Action", "https://academy.claude.com/courses/claude-code-in-action", "Study coding workflows and review strategies. Running the CLI may require paid access.", "Course"],
      ["Anthropic · Building with the Claude API", "https://academy.claude.com/courses/building-with-the-claude-api", "Learn message handling and tool calls. Live API exercises may incur usage fees.", "Course"],
      ["Microsoft · Generative AI for Beginners", "https://microsoft.github.io/generative-ai-for-beginners/", "Study prompts, retrieval and app design. Hosted model calls may cost extra.", "Course"],
      ["Microsoft · Generative AI for Beginners in .NET", "https://github.com/microsoft/Generative-AI-for-beginners-dotnet", "Explore C# examples and local model options. Cloud services can cost extra.", "Course"],
      ["Anthropic · Interactive Prompt Engineering Tutorial", "https://github.com/anthropics/prompt-eng-interactive-tutorial", "Compare prompts and revise instructions with public exercises. API usage can cost extra.", "Practice"],
      ["OpenAI Cookbook", "https://github.com/openai/openai-cookbook", "Read worked examples for structured outputs, retrieval and evaluation. Running API examples can cost extra.", "Practice"],
      ["Full Stack · LLM Bootcamp", "https://fullstackdeeplearning.com/llm-bootcamp/", "Study prompt design, user experience and deployment through public lectures.", "Course"],
    ],
    "Language and transformers": [
      ["Hugging Face · Tokenizers", "https://huggingface.co/learn/llm-course/chapter6/1", "Compare tokenization methods and train a tokenizer.", "Course lesson"],
      ["Hugging Face · Common NLP Tasks", "https://huggingface.co/learn/llm-course/chapter7/1", "Try token classification, summarization and question answering.", "Course lesson"],
      ["Google · Text Classification", "https://developers.google.com/machine-learning/guides/text-classification", "Inspect text data and select a baseline classifier.", "Documentation"],
      ["Google · Introduction to Large Language Models", "https://developers.google.com/machine-learning/crash-course/llm", "Study tokens, attention and common limitations of language models.", "Course lesson"],
      ["Sebastian Raschka · Build an LLM from Scratch", "https://github.com/rasbt/LLMs-from-scratch", "Work through the free companion code and notebooks. The commercial book is separate.", "Practice"],
      ["Stanford CS224N · NLP with Deep Learning", "https://web.stanford.edu/class/cs224n/", "Study word representations, attention and transformers using public materials.", "Course"],
      ["Stanford CS224W · Machine Learning with Graphs", "https://web.stanford.edu/class/cs224w/", "Explore graph representations and message passing with course notes.", "Course"],
      ["Stanford CS25 · Transformers United", "https://web.stanford.edu/class/cs25/", "Explore research seminars on transformer architectures and applications.", "Course"],
      ["MIT · Advanced Natural Language Processing", "https://ocw.mit.edu/courses/6-864-advanced-natural-language-processing-fall-2005/", "Study classic statistical methods with archived MIT lecture notes and assignments.", "Course"],
      ["Jurafsky and Martin · Speech and Language Processing", "https://web.stanford.edu/~jurafsky/slp3/", "Read the freely available draft chapters on text, speech and language models.", "Book"],
    ],
    "Fine-tuning and alignment": [
      ["Hugging Face · The smol course", "https://huggingface.co/learn/smol-course/unit0/1", "Adapt a small language model with supervised training and preference data. Check computing needs first.", "Course"],
      ["Hugging Face · Supervised Fine-Tuning", "https://huggingface.co/learn/llm-course/chapter11/1", "Prepare instruction examples and evaluate a tuned model.", "Course lesson"],
      ["Hugging Face · Open R1 for Students", "https://huggingface.co/learn/llm-course/chapter12/1", "Study reasoning models and reinforcement learning with worked examples.", "Course lesson"],
      ["Hugging Face · PEFT", "https://huggingface.co/docs/peft/index", "Compare low-rank adapters and other parameter-efficient techniques.", "Documentation"],
      ["Hugging Face · TRL", "https://huggingface.co/docs/trl/index", "Explore supervised training and preference optimization workflows.", "Documentation"],
    ],
    "Agents and MCP": [
      ["Anthropic · Introduction to Model Context Protocol", "https://academy.claude.com/courses/introduction-to-model-context-protocol", "Learn how a client discovers and invokes tools exposed by an MCP server.", "Course"],
      ["Anthropic · Advanced MCP Topics", "https://academy.claude.com/courses/model-context-protocol-advanced-topics", "Study more complex server interactions and implementation patterns.", "Course"],
      ["Hugging Face · Model Context Protocol Course", "https://huggingface.co/learn/mcp-course/unit0/introduction", "Study MCP with Anthropic. Unit 1 covers fundamentals certification. Check current submission windows for later assignments.", "Course"],
      ["Microsoft · AI Agents for Beginners", "https://microsoft.github.io/ai-agents-for-beginners/", "Study planning, tool use and agent design patterns. Hosted model calls may cost extra.", "Course"],
      ["Microsoft · MCP for Beginners", "https://github.com/microsoft/mcp-for-beginners", "Build a client and server using practical examples in several programming languages.", "Course"],
      ["Anthropic · Demystifying Evals for AI Agents", "https://www.anthropic.com/research/demystifying-evals-for-ai-agents", "Design a task set and decide what to score in a multi-step agent run.", "Research & essays"],
    ],
    "Retrieval and embeddings": [
      ["Google · Embeddings", "https://developers.google.com/machine-learning/crash-course/embeddings", "Explore how vectors represent similarity and how to interpret their dimensions.", "Course lesson"],
      ["DataTalks.Club · LLM Zoomcamp", "https://github.com/DataTalksClub/llm-zoomcamp", "Build a question-answering system with search, retrieval and evaluation. Choose local models to avoid API fees.", "Course"],
      ["Sentence Transformers · Semantic Search", "https://www.sbert.net/examples/sentence_transformer/applications/semantic-search/README.html", "Compare query and document embeddings with runnable examples.", "Practice"],
      ["Prompt Engineering Guide · Retrieval-Augmented Generation", "https://www.promptingguide.ai/techniques/rag", "Follow how retrieved passages become part of a model prompt.", "Documentation"],
    ],
    "Vision, audio and multimodal AI": [
      ["Hugging Face · Audio Course", "https://huggingface.co/learn/audio-course/chapter0/introduction", "Explore audio datasets, speech recognition and classification with transformers.", "Course"],
      ["fast.ai · Practical Deep Learning Part 2", "https://course.fast.ai/Lessons/part2.html", "Implement diffusion models from the ground up in Python notebooks.", "Course"],
    ],
    "Reinforcement learning and robotics": [
      ["Hugging Face · Deep Reinforcement Learning", "https://huggingface.co/learn/deep-rl-course/unit0/introduction", "Train agents in simulated environments. Complete 80% of assignments for a certificate or 100% for honors.", "Course"],
      ["Berkeley CS285 · Deep Reinforcement Learning", "https://rail.eecs.berkeley.edu/deeprlcourse/", "Study policy gradients, actor-critic methods and model-based control.", "Course"],
      ["MIT · Underactuated Robotics", "https://underactuated.mit.edu/", "Read the online text on dynamics, planning and feedback control.", "Book"],
      ["MIT · Robotic Manipulation", "https://manipulation.csail.mit.edu/", "Explore perception, grasping and motion planning using simulation.", "Book"],
      ["Kaggle · Intro to Game AI and Reinforcement Learning", "https://www.kaggle.com/learn/intro-to-game-ai-and-reinforcement-learning", "Program game-playing agents and compare strategies in notebooks.", "Course"],
    ],
    "Deployment and MLOps": [
      ["Google · Rules of Machine Learning", "https://developers.google.com/machine-learning/guides/rules-of-ml", "Plan data checks, baselines and monitoring for production systems.", "Documentation"],
      ["Microsoft · Edge AI for Beginners", "https://github.com/microsoft/edgeai-for-beginners", "Learn about running models on devices. Some examples require specific hardware.", "Course"],
      ["DataTalks.Club · MLOps Zoomcamp", "https://github.com/DataTalksClub/mlops-zoomcamp", "Study experiment tracking, automation and monitoring. Cloud infrastructure may cost extra.", "Course"],
      ["Full Stack Deep Learning", "https://fullstackdeeplearning.com/course/2022/", "Explore a model’s lifecycle from dataset management to deployment and monitoring.", "Course"],
      ["Made With ML", "https://madewithml.com/", "Follow an applied curriculum on testing, reproducibility and production workflows.", "Course"],
      ["Introduction to Machine Learning Interviews", "https://huyenchip.com/ml-interviews-book/", "Practice explaining modeling choices and end-to-end system design.", "Book"],
      ["Gradio · Quickstart", "https://gradio.app/guides/quickstart", "Build a local browser interface for a Python model.", "Practice"],
      ["MLflow · Machine Learning", "https://mlflow.org/docs/latest/ml/", "Track parameters, artifacts and metrics for reproducible comparisons.", "Documentation"],
      ["vLLM · Quickstart", "https://docs.vllm.ai/en/latest/getting_started/quickstart/", "Learn the hardware requirements and steps for serving an open model.", "Documentation"],
    ],
    "Responsible AI": [
      ["Google · Fairness", "https://developers.google.com/machine-learning/crash-course/fairness", "Identify hidden sources of bias and test outcomes across groups.", "Course lesson"],
      ["Fairness and Machine Learning", "https://fairmlbook.org/", "Read the online textbook on discrimination, classification and trade-offs.", "Book"],
      ["Kaggle · Intro to AI Ethics", "https://www.kaggle.com/learn/intro-to-ai-ethics", "Practice identifying ethical issues and reasoning about harm.", "Course"],
      ["Google PAIR · People and AI Guidebook", "https://pair.withgoogle.com/guidebook/", "Design human feedback, explanations and recovery paths for AI products.", "Book"],
      ["OECD · AI Principles", "https://oecd.ai/en/ai-principles", "Review principles for transparency, accountability and responsible use.", "Research & essays"],
    ],
    "Projects and research": [
      ["Hugging Face · Open-Source AI Cookbook", "https://huggingface.co/learn/cookbook/index", "Build with open models using practical notebooks. Some examples require a GPU.", "Practice"],
    ],
  };
  const updates = {"r1197": "Harvard CS50 AI with Python. Score at least 70% on each project for the free CS50 certificate. The edX verified certificate is optional and paid.", "r0805": "Complete Unit 1 for the fundamentals certificate. The full certificate also requires a use case and final challenge. Model or compute costs may apply."};
  const credentials = new Set(["r1197", "r0805", "https://academy.claude.com/courses/claude-101", "https://academy.claude.com/courses/ai-fluency-framework-foundations", "https://www.credly.com/org/ibm-skillsbuild/badge/artificial-intelligence-fundamentals", "https://huggingface.co/learn/mcp-course/unit0/introduction", "https://huggingface.co/learn/deep-rl-course/unit0/introduction"]);
  const roadmap = [
    "Use Claude 101 or Elements of AI to compare two answers with reliable sources. Record one failure.",
    "Learn Python and linear algebra, then use the Google ML Crash Course to build and test a baseline.",
    "Train a scikit-learn or PyTorch model. Compare errors on a held-out set and explain a limitation.",
    "Build a small retrieval assistant with open models. Check its citations and measure response quality.",
    "Compare two systems on the same evaluation set. Publish code, a model card, costs and a reproducible report."
];
  const topics = Object.keys(additions);
  const certificateTopic = 'Free certificates and badges';
  const track = {
    id, name: 'Free AI Learning', group: 'Intelligence',
    description: 'Learn AI from scratch or specialize in language models, AI agents, vision, robotics and MLOps.',
    project: 'Compare two models on a small test set. Publish the results, errors and limitations.',
    topics: [certificateTopic, ...topics]
  };
  const byId = new Map(catalog.resources.map(r => [r.id, r]));
  const byUrl = new Map(catalog.resources.map(r => [r.url, r]));
  function include(resource, topic, category) {
    if (!resource.tracks.includes(id)) resource.tracks.push(id);
    resource.placements.push({track:id, topic, category});
    if (credentials.has(resource.id) || credentials.has(resource.url)) {
      resource.placements.push({track:id, topic:certificateTopic, category});
    }
  }
  for (const topic of topics) {
    for (const key of shared[topic]) {
      const resource = byId.get(key);
      if (updates[key]) resource.description = updates[key];
      if (resource.url.includes('youtube.com/playlist')) resource.description += ' Playlist availability unverified.';
      include(resource, topic, resource.placements[0].category);
    }
    for (const [title,url,description,category] of additions[topic]) {
      let resource = byUrl.get(url);
      if (!resource) {
        // The provider URL stays stable when a course is reordered or retitled.
        resource = {
          id:'ai-'+url.slice(8).replace(/[^a-z0-9]+/gi,'-').toLowerCase(),
          title,url,description,access:'Free learning material',status:'reviewed',
          origins:['resources/ai-learning/README.md'],tracks:[],placements:[]
        };
        catalog.resources.push(resource);
        byUrl.set(url,resource);
      }
      include(resource,topic,category);
    }
  }
  catalog.tracks.splice(catalog.tracks.findIndex(t=>t.id==='ai'),0,track);
  catalog.curriculumTopics[id]=track.topics;
  catalog.reviewedCount=catalog.resources.length;
  window.TOHKHHUI_AI={id,roadmap,certificateTopic};
})();

(()=>{const d=window.TOHKHHUI_CATALOG,id="creative-engineering",rows=[["https://huggingface.co/learn/agents-course","Agentic AI","Hugging Face Agents Course"],["https://github.com/openai/openai-agents-python","Agentic AI","OpenAI Agents SDK"],["https://github.com/langchain-ai/langgraph","Agentic AI","LangGraph"],["https://github.com/modelcontextprotocol/python-sdk","Agentic AI","MCP Python SDK"],["https://github.com/lemomo-ai/lemo-opuscar","Motion graphics","Lemo Opuscar"],["https://github.com/ManimCommunity/manim","Motion graphics","Manim"],["https://github.com/patch-gg/pixelfx","Motion graphics","pixelfx"],["https://github.com/Vincentwei1021/video-shotcraft","Motion graphics","Video ShotCraft"],["https://github.com/motion-canvas/motion-canvas","Motion graphics","Motion Canvas"],["https://github.com/remotion-dev/remotion","Motion graphics","Remotion"],["https://docs.blender.org/manual/en/latest/","3D and simulation","Blender manual"],["https://github.com/ahujasid/mcp-for-blender","3D and simulation","Blender MCP"],["https://github.com/pmndrs/react-three-rapier","3D and simulation","React Three Rapier"],["https://github.com/mrdoob/three.js","3D and simulation","Three.js"],["https://www.blackmagicdesign.com/products/davinciresolve/training","Editing and audio","DaVinci Resolve training"],["https://ffmpeg.org/documentation.html","Editing and audio","FFmpeg"],["https://github.com/librosa/librosa","Editing and audio","librosa"],["https://kdenlive.org/","Editing and audio","Kdenlive"],["https://github.com/openai/whisper","Editing and audio","Whisper"],["https://polyhaven.com/","Creative assets","Poly Haven"],["https://ambientcg.com/","Creative assets","ambientCG"],["https://commons.wikimedia.org/","Creative assets","Wikimedia Commons"]],topics=[...new Set(rows.map(r=>r[1]))];if(d.tracks.some(t=>t.id===id))return;d.tracks.push({id,name:"Agentic Filmmaking & Creative Engineering",group:"Engineering",description:"Agentic video editing, motion graphics, filmmaking, 3D animation and sound design.",project:"Produce a 60-second film with documented sources and human approval.",topics});d.curriculumTopics[id]=topics;for(const [url,topic,title] of rows){let r=d.resources.find(x=>x.url.replace(/\/$/,"")===url.replace(/\/$/,""));if(!r){r={id:"creative-"+title.toLowerCase().replace(/[^a-z0-9]+/g,"-"),title,url,description:topic+" resource for agentic filmmaking and creative engineering. Check current license and compute costs.",access:"Free learning material; tool costs may vary",status:"unverified",origins:["Creative Engineering workspace"],tracks:[],placements:[]};d.resources.push(r)}if(!r.tracks.includes(id))r.tracks.push(id);r.placements.push({track:id,topic,category:"Documentation"})}d.reviewedCount=d.resources.filter(r=>r.status==="reviewed").length})();
(()=>{const d=window.TOHKHHUI_CATALOG,id="creative-engineering",rows=[["Teardown","elvarofficial/teardown","3D and simulation","Mechanical explainer workflows"],["WebGL Fluid Simulation","PavelDoGreat/WebGL-Fluid-Simulation","Motion graphics","GPU fluid effects and transitions"],["Spark","sparkjsdev/spark","3D and simulation","Gaussian splat rendering in Three.js; reconstruction requires separate input preparation"],["Anatomy Reveal","annnguyentt/anatomy-reveal-skill","3D and simulation","Object dissection and reveal workflows"],["Image to Three.js","img2threejs/img2threejs","3D and simulation","Image-guided procedural modeling"],["Motion Canvas Agent Skill","VideoZero/skills","Motion graphics","Programmatic concept explainers"],["Cinetic","Leonxlnx/cinetic","Agentic AI","Storyboard-led video workflows"],["Huashu Art Motion","alchaincyf/huashu-art-motion","Motion graphics","Artistic animation recipes"],["REA Video","JuneYaooo/rea-video","Editing and audio","Shot and timing analysis"],["Rhubarb Lip Sync","DanielSWolf/rhubarb-lip-sync","Editing and audio","2D character lip synchronization"],["Real-ESRGAN","xinntao/Real-ESRGAN","Editing and audio","Local image restoration and frame upscaling"],["Three.quarks","Alchemist0823/three.quarks","3D and simulation","Particle effects"],["LottieFiles Motion Design Skill","LottieFiles/motion-design-skill","Motion graphics","Motion design principles"],["GSAP Skills","greensock/gsap-skills","Motion graphics","SVG and timeline animation"],["OPEN VIDEO EDIT","kevinbadi/open-edits","Editing and audio","Video editing agent workflow"],["MG Styles 15","Vincentwei1021/mg-styles-15","Motion graphics","Code-driven motion styles"],["Anidoodle","alexgreensh/anidoodle","Motion graphics","Doodle and procedural animation"],["Huashu Motion","alchaincyf/huashu-motion","Editing and audio","Audio-led motion graphics"],["OpenFilm","openfilm/openfilm","Agentic AI","AI video production workflow"]];for(const [title,path,topic,description] of rows){const url="https://github.com/"+path;let r=d.resources.find(x=>x.url.replace(/\/$/,"").toLowerCase()===url.toLowerCase());if(!r){r={id:"creative-"+title.toLowerCase().replace(/[^a-z0-9]+/g,"-"),title,url,description:description+". Repository and license not independently verified.",access:"Free learning material; tool costs may vary",status:"unverified",origins:["Creative Engineering workspace"],tracks:[],placements:[]};d.resources.push(r)}if(!r.tracks.includes(id))r.tracks.push(id);if(!r.placements.some(p=>p.track===id&&p.topic===topic))r.placements.push({track:id,topic,category:"Documentation"})}})();