import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Form,
  Stack,
  TextInput,
  NumberInput,
  Select,
  SelectItem,
  Button,
  Tile,
  TileGroup,
  RadioTile
} from '@carbon/react';
import { ArrowRight, ArrowLeft, Checkmark } from '@carbon/icons-react';
import StepBreadcrumb from '../components/StepBreadcrumb';
import './SignUpPage.scss';

const CarSVG = () => (
  <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M27.5063 14.9437L20.2594 12.3375L17.2219 8.53125C16.9582 8.20912 16.6264 7.94952 16.2503 7.77118C15.8742 7.59285 15.4631 7.50023 15.0469 7.5H7.54688C7.08935 7.50236 6.63932 7.61631 6.2358 7.83196C5.83228 8.0476 5.48746 8.35844 5.23125 8.7375L2.69062 12.4875C2.16433 13.2587 1.88032 14.1695 1.875 15.1031V22.5C1.875 22.7486 1.97377 22.9871 2.14959 23.1629C2.3254 23.3387 2.56386 23.4375 2.8125 23.4375H4.81875C5.03464 24.2319 5.50594 24.9332 6.15993 25.4332C6.81393 25.9332 7.61428 26.2041 8.4375 26.2041C9.26072 26.2041 10.0611 25.9332 10.7151 25.4332C11.3691 24.9332 11.8404 24.2319 12.0562 23.4375H17.9437C18.1596 24.2319 18.6309 24.9332 19.2849 25.4332C19.9389 25.9332 20.7393 26.2041 21.5625 26.2041C22.3857 26.2041 23.1861 25.9332 23.8401 25.4332C24.4941 24.9332 24.9654 24.2319 25.1813 23.4375H27.1875C27.4361 23.4375 27.6746 23.3387 27.8504 23.1629C28.0262 22.9871 28.125 22.7486 28.125 22.5V15.825C28.1249 15.6323 28.0655 15.4444 27.9548 15.2867C27.844 15.129 27.6874 15.0093 27.5063 14.9437Z" fill="currentColor"/>
  </svg>
);

const HomeSVG = () => (
  <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M15.574 2.07551C15.4076 1.94565 15.2026 1.87512 14.9915 1.87512C14.7804 1.87512 14.5754 1.94565 14.409 2.07551L0.9375 12.5808L2.10253 14.0542L3.75 12.7697V24.3751C3.75102 24.872 3.94889 25.3484 4.3003 25.6998C4.65171 26.0512 5.12803 26.249 5.625 26.2501H24.375C24.872 26.2491 25.3484 26.0513 25.6998 25.6999C26.0512 25.3484 26.2491 24.8721 26.25 24.3751V12.7782L27.8975 14.0626L29.0625 12.589L15.574 2.07551ZM16.875 24.3751H13.125V16.8751H16.875V24.3751ZM18.75 24.3751V16.8751C18.7494 16.378 18.5517 15.9014 18.2002 15.5499C17.8487 15.1984 17.3721 15.0006 16.875 15.0001H13.125C12.6279 15.0006 12.1512 15.1983 11.7997 15.5498C11.4482 15.9013 11.2505 16.3779 11.25 16.8751V24.3751H5.625V11.3077L15 4.0046L24.375 11.3176V24.3751H18.75Z" fill="currentColor"/>
  </svg>
);

export default function SignUpPage() {
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    streetAddress: '',
    city: '',
    state: '',
    zipCode: '',
    insuranceType: '',
    carMake: '',
    carModel: '',
    carYear: '',
    carMileage: '',
    carMilesPerYear: '',
    carVin: '',
    homeType: '',
    homeYear: '',
    homeSquareFeet: '',
    homeValue: '',
    coverageLevel: '',
    deductible: ''
  });

  const [touched, setTouched] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    if (name) {
      setTouched(prev => ({ ...prev, [name]: true }));
    }
  };

  const validateField = (name, value) => {
    switch (name) {
      case 'firstName':
      case 'lastName':
      case 'streetAddress':
      case 'city':
      case 'carMake':
      case 'carModel':
        return String(value).trim() === '' ? 'This field is required' : '';
      case 'email':
        if (String(value).trim() === '') return 'This field is required';
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value)) ? '' : 'Please enter a valid email address';
      case 'phone':
        if (String(value).trim() === '') return 'This field is required';
        const digits = String(value).replace(/\D/g, '');
        return digits.length >= 10 ? '' : 'Please enter a valid 10-digit phone number';
      case 'dateOfBirth':
        return value === '' ? 'Date of birth is required' : '';
      case 'state':
        return value === '' ? 'Please select a state' : '';
      case 'zipCode':
        if (String(value).trim() === '') return 'This field is required';
        return /^\d{5}(-\d{4})?$/.test(String(value)) ? '' : 'Please enter a valid zip code';
      case 'carYear':
        return value === '' ? 'Please select a year' : '';
      case 'carMileage':
        if (value === '') return 'This field is required';
        return Number(value) < 0 ? 'Please enter a valid mileage' : '';
      case 'carMilesPerYear':
        if (value === '') return 'This field is required';
        return Number(value) < 0 ? 'Please enter a valid miles per year' : '';
      case 'carVin':
        if (value) {
          return /^[A-HJ-NPR-Z0-9]{17}$/i.test(String(value)) ? '' : 'VIN must be exactly 17 characters';
        }
        return '';
      case 'homeType':
        return value === '' ? 'Please select a home type' : '';
      case 'homeYear':
        return value === '' ? 'Please select a year built' : '';
      case 'homeSquareFeet':
        if (value === '') return 'This field is required';
        return Number(value) <= 0 ? 'Please enter a valid square footage' : '';
      case 'homeValue':
        if (value === '') return 'This field is required';
        return Number(value) <= 0 ? 'Please enter a valid home value' : '';
      case 'coverageLevel':
        return value === '' ? 'Please select a coverage level' : '';
      case 'deductible':
        return value === '' ? 'Please select a deductible' : '';
      default:
        return '';
    }
  };

  const getFieldError = (name) => {
    if (touched[name]) {
      return validateField(name, formData[name]);
    }
    return '';
  };

  const selectInsuranceType = (value) => {
    setFormData(prev => ({ ...prev, insuranceType: value }));
  };

  const steps = useMemo(() => {
    const baseSteps = [
      { id: 'personal', label: 'Info', key: 'personal' },
      { id: 'address', label: 'Address', key: 'address' },
      { id: 'insurance', label: 'Type', key: 'insurance' }
    ];

    const { insuranceType } = formData;
    if (insuranceType === 'car' || insuranceType === 'both') {
      baseSteps.push({ id: 'car', label: 'Car', key: 'car' });
    }
    if (insuranceType === 'home' || insuranceType === 'both') {
      baseSteps.push({ id: 'home', label: 'Home', key: 'home' });
    }

    baseSteps.push({ id: 'coverage', label: 'Coverage', key: 'coverage' });
    baseSteps.push({ id: 'review', label: 'Review', key: 'review' });

    return baseSteps;
  }, [formData.insuranceType]);

  useEffect(() => {
    if (currentStep >= steps.length) {
      setCurrentStep(steps.length - 1);
    }
  }, [steps.length, currentStep]);

  const isStepValid = () => {
    const stepId = steps[currentStep]?.id;
    switch (stepId) {
      case 'personal':
        return !validateField('firstName', formData.firstName) &&
               !validateField('lastName', formData.lastName) &&
               !validateField('email', formData.email) &&
               !validateField('phone', formData.phone) &&
               !validateField('dateOfBirth', formData.dateOfBirth);
      case 'address':
        return !validateField('streetAddress', formData.streetAddress) &&
               !validateField('city', formData.city) &&
               !validateField('state', formData.state) &&
               !validateField('zipCode', formData.zipCode);
      case 'insurance':
        return formData.insuranceType !== '';
      case 'car':
        return !validateField('carMake', formData.carMake) &&
               !validateField('carModel', formData.carModel) &&
               !validateField('carYear', formData.carYear) &&
               !validateField('carMileage', formData.carMileage) &&
               !validateField('carMilesPerYear', formData.carMilesPerYear) &&
               !validateField('carVin', formData.carVin);
      case 'home':
        return !validateField('homeType', formData.homeType) &&
               !validateField('homeYear', formData.homeYear) &&
               !validateField('homeSquareFeet', formData.homeSquareFeet) &&
               !validateField('homeValue', formData.homeValue);
      case 'coverage':
        return !validateField('coverageLevel', formData.coverageLevel) &&
               !validateField('deductible', formData.deductible);
      case 'review':
        return true;
      default:
        return false;
    }
  };

  const markStepTouched = () => {
    const stepId = steps[currentStep]?.id;
    const fieldsToTouch = {};

    let fields = [];
    if (stepId === 'personal') fields = ['firstName', 'lastName', 'email', 'phone', 'dateOfBirth'];
    if (stepId === 'address') fields = ['streetAddress', 'city', 'state', 'zipCode'];
    if (stepId === 'car') fields = ['carMake', 'carModel', 'carYear', 'carMileage', 'carMilesPerYear', 'carVin'];
    if (stepId === 'home') fields = ['homeType', 'homeYear', 'homeSquareFeet', 'homeValue'];
    if (stepId === 'coverage') fields = ['coverageLevel', 'deductible'];

    fields.forEach(field => {
      fieldsToTouch[field] = true;
    });

    setTouched(prev => ({ ...prev, ...fieldsToTouch }));
  };

  const nextStep = () => {
    markStepTouched();
    if (isStepValid() && currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
      window.scrollTo(0, 0);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
      window.scrollTo(0, 0);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    markStepTouched();
    if (isStepValid()) {
      console.log('Form submitted:', formData);
      navigate('/dashboard');
    }
  };

  const renderStepContent = () => {
    const stepId = steps[currentStep]?.id;

    switch (stepId) {
      case 'personal':
        return (
          <>
            <div className="form-step-header">
              <h2 className="form-step-title">Personal Information</h2>
              <div className="form-step-divider" />
            </div>
            <p className="form-step-description">Let's start with some basic information about you.</p>
            <Stack gap={5}>
              <TextInput
                id="firstName"
                name="firstName"
                labelText="First Name"
                value={formData.firstName}
                onChange={handleChange}
                onBlur={handleBlur}
                invalid={!!getFieldError('firstName')}
                invalidText={getFieldError('firstName')}
                placeholder="Enter your first name"
                size="lg"
                required
              />
              <TextInput
                id="lastName"
                name="lastName"
                labelText="Last Name"
                value={formData.lastName}
                onChange={handleChange}
                onBlur={handleBlur}
                invalid={!!getFieldError('lastName')}
                invalidText={getFieldError('lastName')}
                placeholder="Enter your last name"
                size="lg"
                required
              />
              <TextInput
                id="email"
                name="email"
                labelText="Email Address"
                type="email"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                invalid={!!getFieldError('email')}
                invalidText={getFieldError('email')}
                placeholder="your.email@example.com"
                size="lg"
                required
              />
              <TextInput
                id="phone"
                name="phone"
                labelText="Phone Number"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                invalid={!!getFieldError('phone')}
                invalidText={getFieldError('phone')}
                placeholder="(555) 123-4567"
                size="lg"
                required
              />
              <TextInput
                id="dateOfBirth"
                name="dateOfBirth"
                labelText="Date of Birth"
                type="date"
                value={formData.dateOfBirth}
                onChange={handleChange}
                onBlur={handleBlur}
                invalid={!!getFieldError('dateOfBirth')}
                invalidText={getFieldError('dateOfBirth')}
                size="lg"
                required
              />
            </Stack>
          </>
        );

      case 'address':
        return (
          <>
            <div className="form-step-header">
              <h2 className="form-step-title">Your Address</h2>
              <div className="form-step-divider" />
            </div>
            <p className="form-step-description">Let us know where you live</p>
            <Stack gap={5}>
              <TextInput
                id="streetAddress"
                name="streetAddress"
                labelText="Street Address"
                value={formData.streetAddress}
                onChange={handleChange}
                onBlur={handleBlur}
                invalid={!!getFieldError('streetAddress')}
                invalidText={getFieldError('streetAddress')}
                placeholder="123 Main Street"
                size="lg"
                required
              />
              <TextInput
                id="city"
                name="city"
                labelText="City"
                value={formData.city}
                onChange={handleChange}
                onBlur={handleBlur}
                invalid={!!getFieldError('city')}
                invalidText={getFieldError('city')}
                placeholder="Your city"
                size="lg"
                required
              />
              <Select
                id="state"
                name="state"
                labelText="State"
                value={formData.state}
                onChange={handleChange}
                onBlur={handleBlur}
                invalid={!!getFieldError('state')}
                invalidText={getFieldError('state')}
                size="lg"
                required
              >
                <SelectItem disabled hidden value="" text="Select State" />
                <SelectItem value="AL" text="Alabama" />
                <SelectItem value="AK" text="Alaska" />
                <SelectItem value="AZ" text="Arizona" />
                <SelectItem value="AR" text="Arkansas" />
                <SelectItem value="CA" text="California" />
                <SelectItem value="CO" text="Colorado" />
                <SelectItem value="CT" text="Connecticut" />
                <SelectItem value="DE" text="Delaware" />
                <SelectItem value="FL" text="Florida" />
                <SelectItem value="GA" text="Georgia" />
                <SelectItem value="HI" text="Hawaii" />
                <SelectItem value="ID" text="Idaho" />
                <SelectItem value="IL" text="Illinois" />
                <SelectItem value="IN" text="Indiana" />
                <SelectItem value="IA" text="Iowa" />
                <SelectItem value="KS" text="Kansas" />
                <SelectItem value="KY" text="Kentucky" />
                <SelectItem value="LA" text="Louisiana" />
                <SelectItem value="ME" text="Maine" />
                <SelectItem value="MD" text="Maryland" />
                <SelectItem value="MA" text="Massachusetts" />
                <SelectItem value="MI" text="Michigan" />
                <SelectItem value="MN" text="Minnesota" />
                <SelectItem value="MS" text="Mississippi" />
                <SelectItem value="MO" text="Missouri" />
                <SelectItem value="MT" text="Montana" />
                <SelectItem value="NE" text="Nebraska" />
                <SelectItem value="NV" text="Nevada" />
                <SelectItem value="NH" text="New Hampshire" />
                <SelectItem value="NJ" text="New Jersey" />
                <SelectItem value="NM" text="New Mexico" />
                <SelectItem value="NY" text="New York" />
                <SelectItem value="NC" text="North Carolina" />
                <SelectItem value="ND" text="North Dakota" />
                <SelectItem value="OH" text="Ohio" />
                <SelectItem value="OK" text="Oklahoma" />
                <SelectItem value="OR" text="Oregon" />
                <SelectItem value="PA" text="Pennsylvania" />
                <SelectItem value="RI" text="Rhode Island" />
                <SelectItem value="SC" text="South Carolina" />
                <SelectItem value="SD" text="South Dakota" />
                <SelectItem value="TN" text="Tennessee" />
                <SelectItem value="TX" text="Texas" />
                <SelectItem value="UT" text="Utah" />
                <SelectItem value="VT" text="Vermont" />
                <SelectItem value="VA" text="Virginia" />
                <SelectItem value="WA" text="Washington" />
                <SelectItem value="WV" text="West Virginia" />
                <SelectItem value="WI" text="Wisconsin" />
                <SelectItem value="WY" text="Wyoming" />
              </Select>
              <TextInput
                id="zipCode"
                name="zipCode"
                labelText="Zip"
                value={formData.zipCode}
                onChange={handleChange}
                onBlur={handleBlur}
                invalid={!!getFieldError('zipCode')}
                invalidText={getFieldError('zipCode')}
                placeholder="12345"
                size="lg"
                required
              />
            </Stack>
          </>
        );

      case 'insurance':
        return (
          <>
            <div className="form-step-header">
              <h2 className="form-step-title">What Will You Insure</h2>
              <div className="form-step-divider" />
            </div>
            <p className="form-step-description">Which insurance coverage are you looking for</p>
            <div className="insurance-options">
              <TileGroup
                name="insuranceType"
                valueSelected={formData.insuranceType}
                onChange={(value) => selectInsuranceType(value)}
                style={{ width: '100%', gap: 'var(--spacing-03)', display: 'flex', flexDirection: 'column' }}
              >
                {[
                  {
                    value: 'car',
                    title: 'Car Insurance',
                    description: 'Get comprehensive coverage for your vehicle',
                    icons: [<CarSVG key="car" />]
                  },
                  {
                    value: 'home',
                    title: 'Home Insurance',
                    description: 'Protect your most important asset for your family',
                    icons: [<HomeSVG key="home" />]
                  },
                  {
                    value: 'both',
                    title: 'Both Home and Car',
                    description: 'Insure both and get bundle savings',
                    icons: [<CarSVG key="car" />, <HomeSVG key="home" />]
                  }
                ].map(({ value, title, description, icons }) => (
                  <RadioTile
                    key={value}
                    id={`insurance-type-${value}`}
                    value={value}
                    className="insurance-option-tile"
                  >
                    <div className="insurance-option-content">
                      <div className="insurance-option-icons">{icons}</div>
                      <div className="insurance-option-text">
                        <h3 className="insurance-option-title">{title}</h3>
                        <p className="insurance-option-description">{description}</p>
                      </div>
                    </div>
                  </RadioTile>
                ))}
              </TileGroup>
            </div>
          </>
        );

      case 'car':
        return (
          <>
            <div className="form-step-header">
              <h2 className="form-step-title">Car Details</h2>
              <div className="form-step-divider" />
            </div>
            <p className="form-step-description">Tell us about your car</p>
            <Stack gap={5}>
              <TextInput
                id="carMake"
                name="carMake"
                labelText="Make"
                value={formData.carMake}
                onChange={handleChange}
                onBlur={handleBlur}
                invalid={!!getFieldError('carMake')}
                invalidText={getFieldError('carMake')}
                placeholder="e.g. Toyota, Ford"
                size="lg"
                required
              />
              <TextInput
                id="carModel"
                name="carModel"
                labelText="Model"
                value={formData.carModel}
                onChange={handleChange}
                onBlur={handleBlur}
                invalid={!!getFieldError('carModel')}
                invalidText={getFieldError('carModel')}
                placeholder="e.g. Corolla, Bronco"
                size="lg"
                required
              />
              <Select
                id="carYear"
                name="carYear"
                labelText="Year"
                value={formData.carYear}
                onChange={handleChange}
                onBlur={handleBlur}
                invalid={!!getFieldError('carYear')}
                invalidText={getFieldError('carYear')}
                size="lg"
                required
              >
                <SelectItem disabled hidden value="" text="Select Year" />
                {Array.from({ length: 30 }, (_, i) => 2025 - i).map(year => (
                  <SelectItem key={year} value={year.toString()} text={year.toString()} />
                ))}
              </Select>
              <NumberInput
                id="carMileage"
                name="carMileage"
                label="Mileage"
                value={formData.carMileage || ''}
                onChange={(e, { value }) => setFormData(prev => ({ ...prev, carMileage: value }))}
                onBlur={(e) => handleBlur({ target: { name: 'carMileage' } })}
                invalid={!!getFieldError('carMileage')}
                invalidText={getFieldError('carMileage')}
                min={0}
                size="lg"
                required
              />
              <NumberInput
                id="carMilesPerYear"
                name="carMilesPerYear"
                label="Miles driven per year"
                value={formData.carMilesPerYear || ''}
                onChange={(e, { value }) => setFormData(prev => ({ ...prev, carMilesPerYear: value }))}
                onBlur={(e) => handleBlur({ target: { name: 'carMilesPerYear' } })}
                invalid={!!getFieldError('carMilesPerYear')}
                invalidText={getFieldError('carMilesPerYear')}
                min={0}
                size="lg"
                required
              />
              <TextInput
                id="carVin"
                name="carVin"
                labelText="VIN (optional)"
                helperText="17 digits"
                value={formData.carVin}
                onChange={handleChange}
                onBlur={handleBlur}
                invalid={!!getFieldError('carVin')}
                invalidText={getFieldError('carVin')}
                placeholder=""
                size="lg"
              />
            </Stack>
          </>
        );

      case 'home':
        return (
          <>
            <div className="form-step-header">
              <h2 className="form-step-title">Property Details</h2>
              <div className="form-step-divider" />
            </div>
            <p className="form-step-description">Tell us about your home</p>
            <Stack gap={5}>
              <Select
                id="homeType"
                name="homeType"
                labelText="Home Type"
                value={formData.homeType}
                onChange={handleChange}
                onBlur={handleBlur}
                invalid={!!getFieldError('homeType')}
                invalidText={getFieldError('homeType')}
                size="lg"
                required
              >
                <SelectItem disabled hidden value="" text="Select Type" />
                <SelectItem value="single-family" text="Single Family Home" />
                <SelectItem value="townhouse" text="Townhouse" />
                <SelectItem value="condo" text="Condo" />
                <SelectItem value="apartment" text="Apartment" />
              </Select>
              <Select
                id="homeYear"
                name="homeYear"
                labelText="Year Built"
                value={formData.homeYear}
                onChange={handleChange}
                onBlur={handleBlur}
                invalid={!!getFieldError('homeYear')}
                invalidText={getFieldError('homeYear')}
                size="lg"
                required
              >
                <SelectItem disabled hidden value="" text="Select Year" />
                {Array.from({ length: 226 }, (_, i) => 2025 - i).map(year => (
                  <SelectItem key={year} value={year.toString()} text={year.toString()} />
                ))}
              </Select>
              <NumberInput
                id="homeSquareFeet"
                name="homeSquareFeet"
                label="Square Feet"
                helperText="We'll confirm this more accurately later"
                value={formData.homeSquareFeet || ''}
                onChange={(e, { value }) => setFormData(prev => ({ ...prev, homeSquareFeet: value }))}
                onBlur={(e) => handleBlur({ target: { name: 'homeSquareFeet' } })}
                invalid={!!getFieldError('homeSquareFeet')}
                invalidText={getFieldError('homeSquareFeet')}
                min={0}
                size="lg"
                required
              />
              <NumberInput
                id="homeValue"
                name="homeValue"
                label="Estimated Home Value"
                helperText="We'll confirm this more accurately later"
                value={formData.homeValue || ''}
                onChange={(e, { value }) => setFormData(prev => ({ ...prev, homeValue: value }))}
                onBlur={(e) => handleBlur({ target: { name: 'homeValue' } })}
                invalid={!!getFieldError('homeValue')}
                invalidText={getFieldError('homeValue')}
                min={0}
                size="lg"
                required
              />
            </Stack>
          </>
        );

      case 'coverage':
        return (
          <>
            <div className="form-step-header">
              <h2 className="form-step-title">Coverage Preferences</h2>
              <div className="form-step-divider" />
            </div>
            <p className="form-step-description">Choose your coverage level and deductible</p>
            <Stack gap={5}>
              <Select
                id="coverageLevel"
                name="coverageLevel"
                labelText="Coverage Level"
                value={formData.coverageLevel}
                onChange={handleChange}
                onBlur={handleBlur}
                invalid={!!getFieldError('coverageLevel')}
                invalidText={getFieldError('coverageLevel')}
                size="lg"
                required
              >
                <SelectItem disabled hidden value="" text="Select Level" />
                <SelectItem value="basic" text="Basic (State Minimum)" />
                <SelectItem value="standard" text="Standard" />
                <SelectItem value="premium" text="Premium" />
              </Select>
              <Select
                id="deductible"
                name="deductible"
                labelText="Deductible"
                value={formData.deductible}
                onChange={handleChange}
                onBlur={handleBlur}
                invalid={!!getFieldError('deductible')}
                invalidText={getFieldError('deductible')}
                size="lg"
                required
              >
                <SelectItem disabled hidden value="" text="Select Deductible" />
                <SelectItem value="500" text="$500" />
                <SelectItem value="1000" text="$1,000" />
                <SelectItem value="2500" text="$2,500" />
              </Select>
            </Stack>
          </>
        );

      case 'review':
        return (
          <>
            <div className="form-step-header">
              <h2 className="form-step-title">Review & Confirm</h2>
              <div className="form-step-divider" />
            </div>
            <p className="form-step-description">Please verify your information before submitting</p>
            <div className="review-tiles">
              <Tile>
                <h4>Personal Info</h4>
                <p>{formData.firstName} {formData.lastName}</p>
                <p>{formData.email}</p>
                <p>{formData.phone}</p>
              </Tile>
              <Tile>
                <h4>Address</h4>
                <p>{formData.streetAddress}</p>
                <p>{formData.city}, {formData.state} {formData.zipCode}</p>
              </Tile>
              {(formData.insuranceType === 'car' || formData.insuranceType === 'both') && (
                <Tile>
                  <h4>Car Details</h4>
                  <p>{formData.carYear} {formData.carMake} {formData.carModel}</p>
                  {formData.carMileage && <p>{formData.carMileage} mi</p>}
                </Tile>
              )}
              {(formData.insuranceType === 'home' || formData.insuranceType === 'both') && (
                <Tile>
                  <h4>Property Details</h4>
                  <p>{formData.homeType}, Built {formData.homeYear}</p>
                  <p>{formData.homeSquareFeet} sq ft</p>
                </Tile>
              )}
              <Tile>
                <h4>Coverage</h4>
                <p>Level: {formData.coverageLevel}</p>
                <p>Deductible: ${formData.deductible}</p>
              </Tile>
            </div>
          </>
        );

      default:
        return null;
    }
  };

  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === steps.length - 1;

  return (
    <div className="signup-page">
      <div className="signup-page-inner">
        {/* Red hero banner */}
        <div className="signup-hero">
          <h1 className="signup-hero-title">Sign Up for InsureCo</h1>
          <p className="signup-hero-subtitle">Get started with your insurance coverage in just a few steps</p>
        </div>

        {/* Progress indicator card */}
        <div className="signup-progress-card">
          <StepBreadcrumb
            steps={steps}
            currentIndex={currentStep}
            spaceEqually={true}
          />
        </div>

        {/* Form card */}
        <div className="signup-form-card">
          <Form onSubmit={handleSubmit}>
            {renderStepContent()}

            <div className="signup-form-actions">
              {!isFirstStep && (
                <Button
                  kind="tertiary"
                  onClick={() => navigate('/')}
                  className="btn-cancel"
                >
                  Cancel
                </Button>
              )}
              <div className="signup-form-actions-right">
                {!isFirstStep && (
                  <Button
                    kind="secondary"
                    onClick={prevStep}
                    renderIcon={ArrowLeft}
                    className="btn-back"
                  >
                    Back
                  </Button>
                )}
                {!isLastStep ? (
                  <Button
                    kind="primary"
                    onClick={nextStep}
                    disabled={!isStepValid()}
                    renderIcon={ArrowRight}
                    className="btn-next"
                  >
                    Next
                  </Button>
                ) : (
                  <Button
                    kind="primary"
                    type="submit"
                    disabled={!isStepValid()}
                    renderIcon={Checkmark}
                    className="btn-submit"
                  >
                    Complete Sign Up
                  </Button>
                )}
              </div>
            </div>
          </Form>
        </div>
      </div>
    </div>
  );
}
