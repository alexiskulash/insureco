import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Grid,
  Column,
  Form,
  Stack,
  TextInput,
  NumberInput,
  Select,
  SelectItem,
  Button,
  TileGroup,
  RadioTile,
  Tile
} from '@carbon/react';
import { Car, Home as HomeIcon, ArrowRight, ArrowLeft, Checkmark } from '@carbon/icons-react';
import StepBreadcrumb from '../components/StepBreadcrumb';
import './SignUpPage.scss';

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
    carVin: '',
    homeType: '',
    homeYear: '',
    homeSquareFeet: '',
    homeValue: '',
    coverageLevel: '',
    deductible: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleTileChange = (value) => {
    setFormData(prev => ({ ...prev, insuranceType: value }));
  };

  // Build the dynamic steps array
  const steps = useMemo(() => {
    const baseSteps = [
      { id: 'personal', label: 'Personal Info', key: 'personal' },
      { id: 'address', label: 'Address', key: 'address' },
      { id: 'insurance', label: 'Insurance Type', key: 'insurance' }
    ];

    const { insuranceType } = formData;
    if (insuranceType === 'car' || insuranceType === 'both') {
      baseSteps.push({ id: 'car', label: 'Car Details', key: 'car' });
    }
    if (insuranceType === 'home' || insuranceType === 'both') {
      baseSteps.push({ id: 'home', label: 'Home Details', key: 'home' });
    }

    baseSteps.push({ id: 'coverage', label: 'Coverage', key: 'coverage' });
    baseSteps.push({ id: 'review', label: 'Review', key: 'review' });

    return baseSteps;
  }, [formData.insuranceType]);

  // Handle case where navigating backwards and a conditional step was removed
  useEffect(() => {
    if (currentStep >= steps.length) {
      setCurrentStep(steps.length - 1);
    }
  }, [steps.length, currentStep]);

  // Validation
  const isStepValid = () => {
    const stepId = steps[currentStep]?.id;
    switch (stepId) {
      case 'personal':
        return formData.firstName && formData.lastName && formData.email && formData.phone;
      case 'address':
        return formData.streetAddress && formData.city && formData.state && formData.zipCode;
      case 'insurance':
        return formData.insuranceType !== '';
      case 'car':
        return formData.carMake && formData.carModel && formData.carYear;
      case 'home':
        return formData.homeType && formData.homeYear && formData.homeSquareFeet;
      case 'coverage':
        return formData.coverageLevel && formData.deductible;
      case 'review':
        return true;
      default:
        return false;
    }
  };

  const nextStep = () => {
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
          <Stack gap={5}>
            <h2 className="step-title">Personal Info</h2>
            <p className="step-description">Tell us a bit about yourself</p>
            <TextInput
              id="firstName"
              name="firstName"
              labelText="First Name"
              value={formData.firstName}
              onChange={handleChange}
              placeholder="e.g. Jane"
              required
            />
            <TextInput
              id="lastName"
              name="lastName"
              labelText="Last Name"
              value={formData.lastName}
              onChange={handleChange}
              placeholder="e.g. Doe"
              required
            />
            <TextInput
              id="email"
              name="email"
              labelText="Email Address"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="jane.doe@example.com"
              required
            />
            <TextInput
              id="phone"
              name="phone"
              labelText="Phone Number"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="(555) 123-4567"
              required
            />
            <TextInput
              id="dateOfBirth"
              name="dateOfBirth"
              labelText="Date of Birth (optional)"
              type="date"
              value={formData.dateOfBirth}
              onChange={handleChange}
            />
          </Stack>
        );

      case 'address':
        return (
          <Stack gap={5}>
            <h2 className="step-title">Address</h2>
            <p className="step-description">Where is your primary residence?</p>
            <TextInput
              id="streetAddress"
              name="streetAddress"
              labelText="Street Address"
              value={formData.streetAddress}
              onChange={handleChange}
              placeholder="123 Main St"
              required
            />
            <TextInput
              id="city"
              name="city"
              labelText="City"
              value={formData.city}
              onChange={handleChange}
              placeholder="e.g. Austin"
              required
            />
            <div className="form-row-2">
              <Select
                id="state"
                name="state"
                labelText="State"
                value={formData.state}
                onChange={handleChange}
                required
              >
                <SelectItem disabled hidden value="" text="Select State" />
                <SelectItem value="TX" text="Texas" />
                <SelectItem value="CA" text="California" />
                <SelectItem value="NY" text="New York" />
                <SelectItem value="FL" text="Florida" />
              </Select>
              <TextInput
                id="zipCode"
                name="zipCode"
                labelText="ZIP Code"
                value={formData.zipCode}
                onChange={handleChange}
                placeholder="12345"
                required
              />
            </div>
          </Stack>
        );

      case 'insurance':
        return (
          <Stack gap={5}>
            <h2 className="step-title">Insurance Type</h2>
            <p className="step-description">What kind of coverage are you looking for?</p>
            <TileGroup
              name="insuranceType"
              defaultSelected={formData.insuranceType}
              onChange={handleTileChange}
              className="insurance-type-group"
              legend="Insurance Type Options"
            >
              <RadioTile value="car" id="type-car">
                <div className="tile-content">
                  <Car size={32} />
                  <h3>Car Insurance</h3>
                  <p>Protect your vehicle with comprehensive coverage</p>
                </div>
              </RadioTile>
              <RadioTile value="home" id="type-home">
                <div className="tile-content">
                  <HomeIcon size={32} />
                  <h3>Home Insurance</h3>
                  <p>Secure your property and belongings</p>
                </div>
              </RadioTile>
              <RadioTile value="both" id="type-both">
                <div className="tile-content">
                  <div className="tile-icons">
                    <Car size={32} />
                    <HomeIcon size={32} />
                  </div>
                  <h3>Both Car & Home</h3>
                  <p>Bundle and save with combined coverage</p>
                </div>
              </RadioTile>
            </TileGroup>
          </Stack>
        );

      case 'car':
        return (
          <Stack gap={5}>
            <h2 className="step-title">Car Details</h2>
            <p className="step-description">Tell us about your car</p>
            <TextInput
              id="carMake"
              name="carMake"
              labelText="Make"
              value={formData.carMake}
              onChange={handleChange}
              placeholder="e.g. Toyota, Ford"
              required
            />
            <TextInput
              id="carModel"
              name="carModel"
              labelText="Model"
              value={formData.carModel}
              onChange={handleChange}
              placeholder="e.g. Corolla, Bronco"
              required
            />
            <Select
              id="carYear"
              name="carYear"
              labelText="Year"
              value={formData.carYear}
              onChange={handleChange}
              required
            >
              <SelectItem disabled hidden value="" text="Select Year" />
              {Array.from({ length: 30 }, (_, i) => 2025 - i).map(year => (
                <SelectItem key={year} value={year.toString()} text={year.toString()} />
              ))}
            </Select>
            <TextInput
              id="carVin"
              name="carVin"
              labelText="VIN (optional)"
              helperText="17 digits"
              value={formData.carVin}
              onChange={handleChange}
              placeholder=""
            />
          </Stack>
        );

      case 'home':
        return (
          <Stack gap={5}>
            <h2 className="step-title">Home Details</h2>
            <p className="step-description">Tell us about your home</p>
            <Select
              id="homeType"
              name="homeType"
              labelText="Home Type"
              value={formData.homeType}
              onChange={handleChange}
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
              min={0}
              invalidText="Square feet is required"
            />
            
            <NumberInput
              id="homeValue"
              name="homeValue"
              label="Estimated Home Value"
              helperText="We'll confirm this more accurately later"
              value={formData.homeValue || ''}
              onChange={(e, { value }) => setFormData(prev => ({ ...prev, homeValue: value }))}
              min={0}
            />
          </Stack>
        );

      case 'coverage':
        return (
          <Stack gap={5}>
            <h2 className="step-title">Coverage Preferences</h2>
            <p className="step-description">Choose your coverage level and deductible</p>
            <Select
              id="coverageLevel"
              name="coverageLevel"
              labelText="Coverage Level"
              value={formData.coverageLevel}
              onChange={handleChange}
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
              required
            >
              <SelectItem disabled hidden value="" text="Select Deductible" />
              <SelectItem value="500" text="$500" />
              <SelectItem value="1000" text="$1,000" />
              <SelectItem value="2500" text="$2,500" />
            </Select>
          </Stack>
        );

      case 'review':
        return (
          <Stack gap={5}>
            <h2 className="step-title">Review & Confirm</h2>
            <p className="step-description">Please verify your information before submitting</p>
            
            <div className="review-section">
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
                </Tile>
              )}
              
              {(formData.insuranceType === 'home' || formData.insuranceType === 'both') && (
                <Tile>
                  <h4>Home Details</h4>
                  <p>{formData.homeType}, Built in {formData.homeYear}</p>
                  <p>{formData.homeSquareFeet} sq ft</p>
                </Tile>
              )}
              
              <Tile>
                <h4>Coverage Preferences</h4>
                <p>Level: {formData.coverageLevel}</p>
                <p>Deductible: ${formData.deductible}</p>
              </Tile>
            </div>
          </Stack>
        );

      default:
        return null;
    }
  };

  return (
    <Grid className="signup-page">
      <Column sm={4} md={8} lg={16}>
        <div className="signup-container">
          <div className="breadcrumb-container">
            <StepBreadcrumb 
              steps={steps} 
              currentIndex={currentStep} 
              spaceEqually={true} 
            />
          </div>
          
          <div className="signup-form-container">
            <Form onSubmit={handleSubmit}>
              {renderStepContent()}
              
              <div className="signup-actions">
                {currentStep > 0 && (
                  <Button 
                    kind="secondary" 
                    onClick={prevStep}
                    renderIcon={ArrowLeft}
                    className="btn-back"
                  >
                    Back
                  </Button>
                )}
                
                {currentStep < steps.length - 1 ? (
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
            </Form>
          </div>
        </div>
      </Column>
    </Grid>
  );
}
