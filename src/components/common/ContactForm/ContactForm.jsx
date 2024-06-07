import { Flex, Box, Grid, Text } from "@chakra-ui/react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { alphabetRegex, emailRegex } from "../../../utils/regexes";
import CustomInputField from "../CustomInputField/CustomInputField";
import DefaultButton from "../DefaultButton/DefaultButton";
import { API } from "../../../constants/API";
import { WarningIcon } from "@chakra-ui/icons";
import { useState } from "react";

const STYLES = {
  formContainer: {
    margin: "12px 0 32px 0",
    padding: 0,
  },
};

const ContactForm = () => {
  const [responseError, setResponseError] = useState(false);
  const [responseSuccess, setResponseSuccess] = useState(false);
  const validationSchema = Yup.object({
    first_name: Yup.string()
      .required("First Name is required")
      .matches(alphabetRegex, "First Name could receive only letters")
      .min(3, "First Name should be at least 3 characters")
      .max(20, "First Name should not exceed 20 characters")
      .nullable(),
    last_name: Yup.string()
      .required("Last Name is required")
      .matches(alphabetRegex, "Last Name could receive only letters")
      .min(3, "Last Name should be at least 3 characters")
      .max(20, "Last Name should not exceed 20 characters")
      .nullable(),
    email: Yup.string()
      .required("E-mail address is required")
      .matches(
        emailRegex,
        "Email should be of typical e-mail construct such as email@domain.com"
      )
      .nullable(),
    subject: Yup.string()
      .required("Subject is required")
      .min(3, "Subject should be at least 3 characters")
      .max(50, "Subject should not exceed 50 characters")
      .nullable(),
    message: Yup.string()
      .required("Your message is required")
      .min(3, "Message should be at least 3 characters")
      .max(500, "Message should not exceed 500 characters")
      .nullable(),
  });
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(validationSchema),
    mode: "onSubmit",
  });

  const clearMessages = () => {
    setResponseError(false);
    setResponseSuccess(false);
  };

  const onSubmit = (data) => {
    API.axios
      .post(API.createApiRoute("POST", "contacts"), data)
      .then(() => {
        setResponseSuccess(true);
        setResponseError(false);
      })
      .catch(() => setResponseError(true));
  };

  return (
    <Grid w="100%" p={4} sx={STYLES.formContainer}>
      <Flex justify="center" alignItems="center">
        <Box width="100%" textAlign="center">
          <form onSubmit={handleSubmit(onSubmit)}>
            <CustomInputField
              fieldName="first_name"
              placeHolder="First Name"
              register={register}
              errors={errors}
              onChange={clearMessages}
              fromContact
              noMb
            />
            <CustomInputField
              fieldName="last_name"
              placeHolder="Last Name"
              register={register}
              onChange={clearMessages}
              errors={errors}
              fromContact
              noMb
            />
            <CustomInputField
              fieldName="email"
              placeHolder="E-mail"
              onChange={clearMessages}
              register={register}
              errors={errors}
              fromContact
              noMb
            />
            <CustomInputField
              fieldName="subject"
              placeHolder="Subject..."
              onChange={clearMessages}
              register={register}
              errors={errors}
              fromContact
              noMb
            />
            <CustomInputField
              fieldName="message"
              placeHolder="Your Message..."
              onChange={clearMessages}
              type="textArea"
              register={register}
              errors={errors}
              fromContact
              noMb
            />
            {responseError && (
              <Text
                color="red"
                role="alert"
                textAlign="left"
                marginBottom="1.5rem"
              >
                <WarningIcon />
                There was an error, please refresh the page!
              </Text>
            )}
            {responseSuccess && (
              <Text
                color="main.armyGreen"
                role="alert"
                textAlign="left"
                marginBottom="1.5rem"
              >
                <WarningIcon />
                Message sent sucessfully!
              </Text>
            )}
            <DefaultButton type="submit" bg="main.armyGreen" color="white">
              SEND MESSAGE
            </DefaultButton>
          </form>
        </Box>
      </Flex>
    </Grid>
  );
};

export default ContactForm;
