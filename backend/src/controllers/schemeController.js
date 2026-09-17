import Scheme from '../models/Scheme.js';

export const initialSchemesData = [
  {
    schemeId: 'ssy',
    name: 'Sukanya Samriddhi Yojana',
    category: 'Financial Savings & Education',
    targetAudience: 'Girl Child below 10 years',
    benefit: 'High interest rate (8.2%+ p.a.) with tax deduction under Sec 80C.',
    description: "A small deposit savings scheme for the girl child launched as part of the 'Beti Bachao Beti Padhao' campaign.",
    tag: 'Highest Interest Rate',
    icon: '💰',
  },
  {
    schemeId: 'bsy',
    name: 'Balika Samriddhi Yojana',
    category: 'Cash Benefit & Scholarship',
    targetAudience: 'BPL Newborn Girls & Students',
    benefit: 'Rs. 500 post-birth grant + annual scholarships from Class I to X.',
    description: 'A welfare scheme providing post-birth financial grants and annual scholarships to young girls from low-income families.',
    tag: 'BPL Support',
    icon: '🎓',
  },
  {
    schemeId: 'cbse-udaan',
    name: 'CBSE Udaan Scheme',
    category: 'Higher Education & Engineering',
    targetAudience: 'Girls in Class XI & XII (Science)',
    benefit: 'Free online study material, virtual classes & mentoring for JEE prep.',
    description: 'Designed to address the low enrollment ratio of girl students in prestigious engineering institutions across India.',
    tag: 'Engineering Prep',
    icon: '🚀',
  },
  {
    schemeId: 'ksy',
    name: 'Kishori Shakti Yojana',
    category: 'Health & Skill Empowerment',
    targetAudience: 'Adolescent Girls (11-18 years)',
    benefit: 'Nutritional support, vocational training & health awareness.',
    description: 'A holistic empowerment program under ICDS aimed at improving nutritional and health status while building life skills.',
    tag: 'Health & Skills',
    icon: '👩',
  },
];

export const getSchemes = async (req, res, next) => {
  try {
    let schemes = await Scheme.find({});
    if (schemes.length === 0) {
      await Scheme.insertMany(initialSchemesData);
      schemes = await Scheme.find({});
    }

    // Format output to maintain compatibility with existing frontend expectations (snake_case and camelCase)
    const formatted = schemes.map((s) => ({
      id: s._id,
      scheme_id: s.schemeId,
      schemeId: s.schemeId,
      name: s.name,
      category: s.category,
      target_audience: s.targetAudience,
      targetAudience: s.targetAudience,
      benefit: s.benefit,
      description: s.description,
      tag: s.tag,
      icon: s.icon,
    }));

    return res.status(200).json(formatted);
  } catch (error) {
    next(error);
  }
};

export const getSchemeById = async (req, res, next) => {
  try {
    const { schemeId } = req.params;
    const scheme = await Scheme.findOne({ schemeId });

    if (!scheme) {
      return res.status(404).json({ success: false, message: 'Scheme not found' });
    }

    const formatted = {
      id: scheme._id,
      scheme_id: scheme.schemeId,
      schemeId: scheme.schemeId,
      name: scheme.name,
      category: scheme.category,
      target_audience: scheme.targetAudience,
      targetAudience: scheme.targetAudience,
      benefit: scheme.benefit,
      description: scheme.description,
      tag: scheme.tag,
      icon: scheme.icon,
    };

    return res.status(200).json(formatted);
  } catch (error) {
    next(error);
  }
};
