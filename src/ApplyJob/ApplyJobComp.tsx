



import {
  Divider,
  TextInput,
  FileInput,
  Textarea,
  Button,
  Notification,
  rem,
} from '@mantine/core';

import {
  IconPaperclip,
  IconCheck,
} from '@tabler/icons-react';

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ApplyJobComp = () => {
  const [preview, setPreview] = useState(false);
  const [submit, setSubmit] = useState(false);
  const [sec, setSec] = useState(5);

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    website: '',
    cv: null as File | null,
    coverLetter: '',
  });

  const navigate = useNavigate();

  const handleChange = (field: string, value: any) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handlePreview = () => {
    setPreview(!preview);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = () => {
    setSubmit(true);
    setSec(5);
  };

  useEffect(() => {
    if (!submit) return;

    if (sec === 0) {
      navigate('/find-jobs');
      return;
    }

    const timer = setTimeout(() => {
      setSec((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [submit, sec, navigate]);

  const inputClass = preview
    ? 'text-mine-shaft-300 font-semibold'
    : '';

  return (
    <>
      <div className="w-2/3 mx-auto">

        <div className="flex justify-between">
          <div className="flex gap-2 items-center">
            <div className="p-3 bg-mine-shaft-800 rounded-xl">
              <img
                className="h-14"
                src="/Icons/Google.png"
                alt="Google"
              />
            </div>

            <div>
              <div className="font-semibold text-2xl">
                Software-Engineer
              </div>

              <div className="text-lg text-mine-shaft-300">
                Google • 3 days ago • Applicants
              </div>
            </div>
          </div>
        </div>

        <Divider my="xl" />

        <div className="text-xl font-semibold mb-5">
          Submit your application
        </div>

        <div className="flex flex-col gap-5">

          <div className="flex gap-10 [&>*]:w-1/2">
            <TextInput
              label="Full Name"
              withAsterisk
              placeholder="Enter your full name"
              value={form.name}
              onChange={(e) => handleChange('name', e.currentTarget.value)}
              readOnly={preview}
              variant={preview ? 'unstyled' : 'default'}
              className={inputClass}
            />

            <TextInput
              label="Email"
              withAsterisk
              placeholder="Enter your email"
              value={form.email}
              onChange={(e) => handleChange('email', e.currentTarget.value)}
              readOnly={preview}
              variant={preview ? 'unstyled' : 'default'}
              className={inputClass}
            />
          </div>

          <div className="flex gap-10 [&>*]:w-1/2">
            <TextInput
              label="Phone Number"
              withAsterisk
              placeholder="Enter your phone number"
              value={form.phone}
              onChange={(e) => handleChange('phone', e.currentTarget.value)}
              readOnly={preview}
              variant={preview ? 'unstyled' : 'default'}
              className={inputClass}
            />

            <TextInput
              label="Personal Website"
              placeholder="Enter URL"
              value={form.website}
              onChange={(e) => handleChange('website', e.currentTarget.value)}
              readOnly={preview}
              variant={preview ? 'unstyled' : 'default'}
              className={inputClass}
            />
          </div>

          <FileInput
            label="Attach your CV"
            withAsterisk
            placeholder="Upload your CV"
            leftSection={<IconPaperclip stroke={1.5} />}
            leftSectionPointerEvents="none"
            value={form.cv}
            onChange={(file) => handleChange('cv', file)}
            disabled={preview}
            variant={preview ? 'unstyled' : 'default'}
          />

          <Textarea
            label="Cover Letter"
            withAsterisk
            placeholder="Enter something about yourself"
            autosize
            minRows={4}
            value={form.coverLetter}
            onChange={(e) => handleChange('coverLetter', e.currentTarget.value)}
            readOnly={preview}
            variant={preview ? 'unstyled' : 'default'}
            className={inputClass}
          />

          {preview ? (
            <div className="flex gap-10 [&>*]:w-1/2">
              <Button
                fullWidth
                onClick={handlePreview}
                color="brightSun.4"
                variant="outline"
              >
                Edit
              </Button>

              <Button
                fullWidth
                onClick={handleSubmit}
                color="brightSun.4"
                variant="light"
                disabled={submit}
              >
                Submit
              </Button>
            </div>
          ) : (
            <Button
              fullWidth
              onClick={handlePreview}
              color="brightSun.4"
              variant="light"
            >
              Preview
            </Button>
          )}

        </div>
      </div>

      {submit && (
        <Notification
          className="!fixed top-5 left-[35%] z-50"
          icon={<IconCheck style={{ width: rem(20), height: rem(20) }} />}
          color="teal"
          withBorder
          title="All good!"
          withCloseButton={false}
        >
          Redirecting to Find Jobs in {sec} seconds
        </Notification>
      )}
    </>
  );
};

export default ApplyJobComp;




