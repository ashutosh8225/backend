import Joi from 'joi';

export const feedbackSchema = Joi.object({
  feedback: Joi.string().min(3).max(1000).required(),
  name: Joi.string().min(2).max(100).required(),
  country_name: Joi.string().min(2).max(100).required(),
  contact_number: Joi.string().pattern(/^[0-9]{7,15}$/).required(),
  email: Joi.string().email().required(),
});

export function validateFeedback(body: any) {
  const { error } = feedbackSchema.validate(body);
  if (error) {
    throw new Error(error.details[0].message);
  }
}
