import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './styles.css';
import Swal from 'sweetalert2';
import Cookies from 'js-cookie';


interface FormData {
  username: string;
  email: string;
  address: string;
  country: string;
}


interface Errors {
  username?: string;
  email?: string;
  country?: string;
}

interface EventPayload {
  timestamp: string;
  buttonId: string;
  userAgent: string;
  cookieData: Record<string, string>;
  referer: string;
  formData: FormData;
}

const Page: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    username: '',
    email: '',
    address: '',
    country: ''
  });


  useEffect(() => {
    // If values do not exist for real, simulate them...
    if (!Cookies.get('user-id')) {
      setUserCookies(generateUUID(), generateUUID());
    }
  }, []);

  const [errors, setErrors] = useState<Errors>({});
  const [feedback, setFeedback] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>): void => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };


  const validate = (): boolean => {
    const newErrors: Errors = {};
    if (!formData.username) newErrors.username = 'Username is required';
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.country) newErrors.country = 'Country is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };


  const setUserCookies = (userId: string, sessionId: string) => {
    Cookies.set('user-id', userId, { expires: 7 }); 
    Cookies.set('session-id', sessionId, { expires: 1 });
    Cookies.set('source', 'landing-page');
  };

  const getUserCookies = (): Record<string, string> => {
    return {
      'user-id': Cookies.get('user-id') ?? '',
      'session-id': Cookies.get('session-id') ?? '',
      'source': Cookies.get('source') ?? '',
    };
  };

  const generateUUID = (): string => {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      const r = Math.random() * 16 | 0, v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  };



  // const parseCookies = (): Record<string, string> => {
  //   return document.cookie
  //     .split('; ')
  //     .map(cookie => cookie.split('='))
  //     .reduce((acc: Record<string, string>, [key, value]) => {
  //       acc[key] = value;
  //       return acc;
  //     }, {});
  // };

  const resetForm = () => {
    setFormData({
      username: '',
      email: '',
      address: '',
      country: ''
    });
    setErrors({});
  };


  const handleClick = async (buttonId: string): Promise<void> => {
    setFeedback('');
    if (!validate()) {
      Swal.fire({
        title: 'Operation Not Allowed!',
        background: "#FFF",
        text: 'Invalid Data!',
        icon: 'warning',
        confirmButtonColor: "#0e55f0",
        showCancelButton: false,
        confirmButtonText: `OK!`,
        footer: '<b>Please fix validation errors!</b>'

      });
      return;
    }

    setLoading(true);

    const event: EventPayload = {
      timestamp: new Date().toISOString(),
      buttonId,
      userAgent: navigator.userAgent,
      cookieData: getUserCookies(),
      referer: document.referrer,
      formData: { ...formData }
    };

    try {
      const response = await axios.post('http://192.168.0.18:9757/api/v2/click-events', event);
      if (response.status === 200) {
        Swal.fire({
          title: 'Success!',
          background: "#ffffff",
          text: 'Data sent!',
          icon: 'success',
          confirmButtonColor: "#0e55f0",
          showCancelButton: false,
          confirmButtonText: `OK!`,
          footer: `Event "${buttonId}" sent successfully!`

        });

        console.log(event);
        resetForm();
      } else {
        setFeedback(`Failed to send event "${buttonId}".`);
      }
    } catch (error) {

      Swal.fire({
        title: 'Error!',
        background: "#ffffff",
        text: 'Error sending data!',
        icon: 'error',
        confirmButtonColor: "#000",
        showCancelButton: false,
        confirmButtonText: `OK!`,
        footer: `Error sending event "${buttonId}".`

      });
      console.error(`Error sending ${buttonId} event:`, error);
      setFeedback(`Error sending event "${buttonId}".`);
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="form-container">
      <h2>User Registration</h2>
      <form noValidate>
        <div>
          <label>
            Name: <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleInputChange} />
          </label>
          {errors.username && <div style={{ color: 'red' }}>{errors.username}</div>}
        </div>
        <div>
          <label>
            Email: <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange} />
          </label>
          {errors.email && <div style={{ color: 'red' }}>{errors.email}</div>}
        </div>
        <div>
          <label>
            Address: <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleInputChange} />
          </label>
        </div>
        <div style={{ color: 'black' }}>
          <label>
            Country: <select name="country" value={formData.country} onChange={handleInputChange}>
              <option value="">Select Country</option>
              <option value="US">United States</option>
              <option value="DE">Germany</option>
              <option value="BR">Brazil</option>
              <option value="IN">India</option>
              <option value="UK">United Kingdom</option>
            </select>
          </label>
          {errors.country && <div style={{ color: 'red' }}>{errors.country}</div>}
        </div>
      </form>
      <div className="button-group">
        <button onClick={() => handleClick('loginButton')} disabled={loading}>
          Login
        </button>
        <button onClick={() => handleClick('signupButton')} disabled={loading}>
          Sign Up
        </button>
        <button onClick={() => handleClick('helpButton')} disabled={loading}>
          Help
        </button>

        {loading && <div style={{ marginTop: '10px', color: 'blue' }}>Loading...</div>}
        {feedback && <div style={{ marginTop: '10px', color: 'green' }}>{feedback}</div>}
      </div>
    </div>

  );

};

export default Page;
