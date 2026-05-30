document.addEventListener('DOMContentLoaded', () => {
  // Bind form actions if present on Order Page
  const checkoutForm = document.getElementById('checkout-form');
  const payNowBtn = document.getElementById('btn-pay-now');
  const successOverlay = document.getElementById('success-overlay');
  const successOkBtn = document.getElementById('btn-success-ok');

  if (checkoutForm) {
    checkoutForm.addEventListener('submit', (e) => {
      e.preventDefault();
      validateAndCheckout();
    });
  }

  if (payNowBtn) {
    payNowBtn.addEventListener('click', (e) => {
      e.preventDefault();
      validateAndCheckout();
    });
  }

  if (successOkBtn && successOverlay) {
    successOkBtn.addEventListener('click', () => {
      // Clear cart
      if (window.Cart) {
        window.Cart.clear();
      }
      // Hide modal
      successOverlay.classList.remove('active');
      // Redirect to home page
      window.location.href = '../index.html';
    });
  }

  // Active select highlights on Payment Option Cards
  const paymentCards = document.querySelectorAll('.payment-option-card');
  paymentCards.forEach(card => {
    card.addEventListener('click', () => {
      paymentCards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      const radio = card.querySelector('.payment-radio');
      if (radio) radio.checked = true;
    });
  });

  // REGEX-FREE CUSTOM VALIDATIONS
  function validateAndCheckout() {
    // Check if cart has checked items first
    if (window.Cart) {
      const cart = window.Cart.get();
      const checkedCount = cart.filter(item => item.checked).length;
      if (checkedCount === 0) {
        alert("Your order summary is empty. Please select or add products before placing an order!");
        return;
      }
    }

    // Input references
    const fullNameInput = document.getElementById('checkout-fullname');
    const emailInput = document.getElementById('checkout-email');
    const phoneInput = document.getElementById('checkout-phone');
    const addressInput = document.getElementById('checkout-address');
    const cityInput = document.getElementById('checkout-city');
    const postalInput = document.getElementById('checkout-postal');
    const serviceSelect = document.getElementById('checkout-service');
    const termsCheckbox = document.getElementById('checkout-terms');
    
    // Payment radios
    const paymentRadios = document.getElementsByName('payment-method');
    
    let isValid = true;

    // Helper: Reset error indicators
    const errorMessages = document.querySelectorAll('.form-error');
    errorMessages.forEach(err => err.style.display = 'none');

    // Helper: Display single error field
    function showError(elementId, message) {
      const errEl = document.getElementById(elementId);
      if (errEl) {
        errEl.innerText = message;
        errEl.style.display = 'block';
      }
      isValid = false;
    }

    // 1. Full Name Validation (Min 3 chars, letters and spaces only)
    if (fullNameInput) {
      const nameVal = fullNameInput.value.trim();
      if (nameVal.length === 0) {
        showError('err-fullname', 'Full Name is required.');
      } else if (nameVal.length < 3) {
        showError('err-fullname', 'Full Name must be at least 3 characters.');
      } else {
        // Iterate character codes to ensure only alphabetic/spaces exist
        let onlyAlpha = true;
        for (let i = 0; i < nameVal.length; i++) {
          const char = nameVal.charCodeAt(i);
          const isUpper = (char >= 65 && char <= 90);
          const isLower = (char >= 97 && char <= 122);
          const isSpace = (char === 32);
          if (!isUpper && !isLower && !isSpace) {
            onlyAlpha = false;
            break;
          }
        }
        if (!onlyAlpha) {
          showError('err-fullname', 'Full Name must contain letters and spaces only.');
        }
      }
    }

    // 2. Email Validation (Regex-free checking)
    if (emailInput) {
      const emailVal = emailInput.value.trim();
      if (emailVal.length === 0) {
        showError('err-email', 'Email Address is required.');
      } else {
        // Must contain exactly one '@'
        const atIndex = emailVal.indexOf('@');
        const lastAtIndex = emailVal.lastIndexOf('@');
        
        // '@' must exist, must not be the first character, and there must only be one
        if (atIndex <= 0 || atIndex !== lastAtIndex) {
          showError('err-email', 'Please enter a valid Email Address (missing or invalid @).');
        } else {
          // Must contain '.' after '@'
          const dotIndex = emailVal.indexOf('.', atIndex);
          // '.' must not be adjacent to '@' and must not be the last character
          if (dotIndex <= atIndex + 1 || dotIndex === emailVal.length - 1) {
            showError('err-email', 'Please enter a valid Email Address (missing or invalid domain dot).');
          }
        }
      }
    }

    // 3. Phone Number Validation (Regex-free digits check)
    if (phoneInput) {
      const phoneVal = phoneInput.value.trim();
      if (phoneVal.length === 0) {
        showError('err-phone', 'Phone Number is required.');
      } else if (phoneVal.length < 9 || phoneVal.length > 15) {
        showError('err-phone', 'Phone Number must be between 9 and 15 digits.');
      } else {
        let onlyDigits = true;
        for (let i = 0; i < phoneVal.length; i++) {
          const char = phoneVal.charCodeAt(i);
          // 48 ('0') to 57 ('9')
          if (char < 48 || char > 57) {
            onlyDigits = false;
            break;
          }
        }
        if (!onlyDigits) {
          showError('err-phone', 'Phone Number must contain numeric digits only.');
        }
      }
    }

    // 4. Delivery Address Validation (Min 10 characters)
    if (addressInput) {
      const addressVal = addressInput.value.trim();
      if (addressVal.length === 0) {
        showError('err-address', 'Delivery Address is required.');
      } else if (addressVal.length < 10) {
        showError('err-address', 'Please provide a more complete address (min 10 characters).');
      }
    }

    // 5. City Validation (Required)
    if (cityInput) {
      const cityVal = cityInput.value.trim();
      if (cityVal.length === 0) {
        showError('err-city', 'City is required.');
      }
    }

    // 6. Postal Code Validation (5 digits only, regex-free)
    if (postalInput) {
      const postalVal = postalInput.value.trim();
      if (postalVal.length === 0) {
        showError('err-postal', 'Postal Code is required.');
      } else if (postalVal.length !== 5) {
        showError('err-postal', 'Postal Code must be exactly 5 digits.');
      } else {
        let onlyDigits = true;
        for (let i = 0; i < postalVal.length; i++) {
          const char = postalVal.charCodeAt(i);
          if (char < 48 || char > 57) {
            onlyDigits = false;
            break;
          }
        }
        if (!onlyDigits) {
          showError('err-postal', 'Postal Code must contain numeric digits only.');
        }
      }
    }

    // 7. Service Selection Validation
    if (serviceSelect) {
      const serviceVal = serviceSelect.value;
      if (serviceVal === "") {
        showError('err-service', 'Please select an optical service option.');
      }
    }

    // 8. Payment Method Validation
    let paymentSelected = false;
    for (let i = 0; i < paymentRadios.length; i++) {
      if (paymentRadios[i].checked) {
        paymentSelected = true;
        break;
      }
    }
    if (!paymentSelected) {
      const errPayEl = document.getElementById('err-payment');
      if (errPayEl) {
        errPayEl.innerText = 'Please select a Payment Method.';
        errPayEl.style.display = 'block';
      }
      isValid = false;
    }

    // 9. Terms and Agreement Validation
    if (termsCheckbox) {
      if (!termsCheckbox.checked) {
        showError('err-terms', 'You must agree to the terms and conditions.');
      }
    }

    // SUCCESS EXECUTION
    if (isValid) {
      // Show success modal overlay
      if (successOverlay) {
        successOverlay.classList.add('active');
        
        // Perform a nice trigger of animations
        const successCard = successOverlay.querySelector('.success-card');
        if (successCard) {
          successCard.style.transform = 'scale(1)';
          successCard.style.opacity = '1';
        }
      }
    } else {
      // Scroll to the first error
      const firstError = document.querySelector('.form-error[style*="block"]');
      if (firstError) {
        firstError.closest('.form-group').scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }
});
