import { User } from '../models/User.js';
import { Company } from '../models/Company.js';
import { generateToken } from '../middleware/auth.js';

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
export const register = async (req, res) => {
  try {
    const { name, email, password, role, companyName, headline, location } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide name, email and password' });
    }

    const userExists = await User.findOne({ email: email.toLowerCase() });
    if (userExists) {
      return res.status(400).json({ success: false, message: 'User already exists with this email' });
    }

    let companyId = null;
    if (role === 'employer' && companyName) {
      let company = await Company.findOne({ name: { $regex: new RegExp(`^${companyName.trim()}$`, 'i') } });
      if (!company) {
        company = await Company.create({
          name: companyName.trim(),
          industry: 'Technology',
          about: `${companyName} is hiring top talent.`,
        });
      }
      companyId = company._id;
    }

    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password,
      role: role || 'seeker',
      companyName: companyName || '',
      companyId,
      headline: headline || (role === 'employer' ? 'Recruiter / Talent Acquisition' : 'Job Seeker'),
      location: location || '',
    });

    const token = generateToken(user._id);

    return res.status(201).json({
      success: true,
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        headline: user.headline,
        companyName: user.companyName,
        companyId: user.companyId,
        avatar: user.avatar,
        resumeUrl: user.resumeUrl,
        resumeOriginalName: user.resumeOriginalName,
        skills: user.skills,
        location: user.location,
      },
    });
  } catch (error) {
    console.error('Register error:', error);
    return res.status(500).json({ success: false, message: error.message || 'Server error during registration' });
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password' });
    }

    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const token = generateToken(user._id);

    return res.status(200).json({
      success: true,
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        headline: user.headline,
        bio: user.bio,
        companyName: user.companyName,
        companyId: user.companyId,
        avatar: user.avatar,
        resumeUrl: user.resumeUrl,
        resumeOriginalName: user.resumeOriginalName,
        skills: user.skills,
        location: user.location,
        phone: user.phone,
        experience: user.experience,
        education: user.education,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ success: false, message: error.message || 'Server error during login' });
  }
};

// @desc    Get current user profile
// @route   GET /api/auth/me
// @access  Private
export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    return res.status(200).json({ success: true, user });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update user profile
// @route   PUT /api/auth/profile
// @access  Private
export const updateProfile = async (req, res) => {
  try {
    const { name, headline, bio, location, phone, skills, experience, education, companyName } = req.body;

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (name) user.name = name;
    if (headline !== undefined) user.headline = headline;
    if (bio !== undefined) user.bio = bio;
    if (location !== undefined) user.location = location;
    if (phone !== undefined) user.phone = phone;
    if (skills !== undefined) user.skills = Array.isArray(skills) ? skills : skills.split(',').map((s) => s.trim());
    if (experience !== undefined) user.experience = experience;
    if (education !== undefined) user.education = education;
    if (companyName !== undefined) user.companyName = companyName;

    await user.save();

    return res.status(200).json({ success: true, user });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Upload user resume
// @route   POST /api/auth/upload-resume
// @access  Private
export const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Please upload a resume file' });
    }

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const resumePath = `/uploads/${req.file.filename}`;
    user.resumeUrl = resumePath;
    user.resumeOriginalName = req.file.originalname;
    await user.save();

    return res.status(200).json({
      success: true,
      message: 'Resume uploaded successfully',
      resumeUrl: resumePath,
      resumeOriginalName: req.file.originalname,
      user,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
