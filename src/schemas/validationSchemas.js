// src/schemas/validationSchemas.js
import * as yup from 'yup';

export const contactSchema = yup.object({
  name: yup.string().required('Name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  phone: yup.string().required('Phone is required'),
  industry: yup.string().required('Industry is required'),
  message: yup.string().required('Message is required'),
});

export const projectSchema = yup.object({
  name: yup.string().required('Name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  phone: yup.string().required('Phone is required'),
  industryType: yup.string().required('Industry type is required'),
  productionChallenges: yup.string().required('Please describe your challenges'),
  productionTarget: yup.string().required('Production target is required'),
  spaceAvailable: yup.string().required('Available space is required'),
  powerSupply: yup.string().required('Power supply is required'),
});