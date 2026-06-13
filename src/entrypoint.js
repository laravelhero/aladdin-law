import intersect from '@alpinejs/intersect';

/** @param {import('alpinejs').Alpine} Alpine */
export default (Alpine) => {
  Alpine.plugin(intersect);

  /**
   * Reusable inquiry/contact form component.
   * Config is read from the element's data-* attributes so we never have to
   * interpolate strings (e.g. the firm name, which contains an apostrophe)
   * into an inline x-data expression.
   *
   *   data-access-key  — Web3Forms access key
   *   data-subject     — email subject line
   *   data-auto-reset  — "true" to clear the success state after a few seconds
   */
  Alpine.data('inquiryForm', () => ({
    submitted: false,
    loading: false,
    error: false,
    form: { name: '', email: '', phone: '', caseType: '', message: '' },

    resetForm() {
      this.form = { name: '', email: '', phone: '', caseType: '', message: '' };
    },

    async submit() {
      if (!this.form.name || !this.form.phone) return;

      this.loading = true;
      this.error = false;

      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: this.$el.dataset.accessKey,
            subject: this.$el.dataset.subject,
            from_name: this.form.name,
            name: this.form.name,
            email: this.form.email,
            phone: this.form.phone,
            case_type: this.form.caseType,
            message: this.form.message,
          }),
        });

        const data = await response.json();

        if (response.ok && data.success) {
          this.submitted = true;
          this.resetForm();
          if (this.$el.dataset.autoReset === 'true') {
            setTimeout(() => {
              this.submitted = false;
            }, 4000);
          }
        } else {
          this.error = true;
        }
      } catch (e) {
        this.error = true;
      } finally {
        this.loading = false;
      }
    },
  }));
};
