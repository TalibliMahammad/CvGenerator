import * as Yup from 'yup';

export const cvSchema = Yup.object().shape({
  fullName: Yup.string().min(3, 'Çox qısadır').required('Mütləqdir'),
  jobTitle: Yup.string().required('Vəzifə mütləqdir'),
  email: Yup.string().email('Səhv email').required('Mütləqdir'),
  phone: Yup.string().required('Mütləqdir'),
  about: Yup.string().max(300, 'Maksimum 300 simvol'),
  experience: Yup.array()
    .of(
      Yup.object().shape({
        company: Yup.string().required('Company is required'),
        position: Yup.string().required('Position is required'),
        start: Yup.string().required('Start date is required'),
        end: Yup.string().required('End date is required'),
        summary: Yup.string().required('Summary is required'),
      })
    )
    .min(1, 'İş təcrübəsi mütləqdir'),
  education: Yup.array()
    .of(
      Yup.object().shape({
        institution: Yup.string().required('Institution is required'),
        degree: Yup.string().required('Degree is required'),
        start: Yup.string().required('Start date is required'),
        end: Yup.string().required('End date is required'),
        summary: Yup.string().required('Details are required'),
      })
    )
    .min(1, 'Təhsil mütləqdir'),
  certifications: Yup.array().of(
    Yup.object().shape({
      title: Yup.string().required('Title is required'),
      issuer: Yup.string().required('Issuer is required'),
      year: Yup.string().required('Year is required'),
    })
  ),
  skills: Yup.array()
    .of(Yup.string().required('Skill cannot be empty'))
    .min(1, 'Bacarıqlar mütləqdir'),
});
