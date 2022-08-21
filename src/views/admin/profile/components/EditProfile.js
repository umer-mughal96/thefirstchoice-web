import {
  Avatar,
  Button,
  FormControl,
  FormLabel,
  HStack,
  Image,
  Input,
  InputGroup,
  Stack,
  Text,
  useColorModeValue,
  VStack,
  WrapItem,
  useToast,
} from "@chakra-ui/react";
import { updateAccountDetails } from "actions/user";
import { uploadUserProfileImage } from "actions/user";
import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { uploadFile } from "react-s3";

const EditProfile = () => {
  const chooseTextColor = useColorModeValue("#1B254B", "white");
  const textColor = useColorModeValue("navy.700", "white");
  const bgColor = useColorModeValue("white", "navy.800");
  const bgField = useColorModeValue("#F4F7FE", "navy.700");
  const [profileImage, setProfileImage] = useState("");
  const dispatch = useDispatch();
  const toast = useToast();

  const config = {
    bucketName: process.env.bucketname,
    region: "YOUR_REGION_NAME",
    accessKeyId: process.env.AWSAccessKeyId,
    secretAccessKey: process.env.AWSSecretKey,
  };

  const [selectedFile, setSelectedFile] = useState(null);
  console.log(
    "🚀 ~ file: EditProfile.js ~ line 44 ~ EditProfile ~ selectedFile",
    selectedFile
  );

  const handleFileInput = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  const handleUpload = async (file) => {
    console.log("selectedFile", selectedFile);

    uploadFile(file, config)
      .then((data) => console.log("S3 bucket response", data))
      .catch((err) => console.error("S3 error", err));
  };

  const [img, setImg] = useState();
  console.log("🚀 ~ file: EditProfile.js ~ line 60 ~ EditProfile ~ img", img)

  const onImageChange = (e) => {
    const { File } = e.target.files[0];
    setImg(URL.createObjectURL(File));
  };

  const [pImage, setPImage] = useState("");
  console.log(
    "🚀 ~ file: EditProfile.js ~ line 32 ~ EditProfile ~ pImage",
    pImage
  );

  const [showImage, setShowImage] = useState(null);
  console.log("🚀 ~ file: EditProfile.js ~ line 66 ~ EditProfile ~ showImage", showImage)
  const { loading, user } = useSelector((state) => state.Auth);
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
  });

  console.log("user profile Image", user?.profileImage);

  const changeHandler = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const submitHandler = () => {
    dispatch(updateAccountDetails(formData, toast));
  };

  useEffect(() => {
    if (user) {
      setFormData({
        ...formData,
        fullName: user.fullName,
        phoneNumber: user.phoneNumber,
      });
    }
  }, [user]);
  return (
    <HStack width={"100%"} spacing={6} alignItems={"flex-start"}>
      <Stack
        direction="column"
        w={{ base: "100%" }}
        background={bgColor}
        borderRadius="20px"
        p={"10px"}
        alignItems={"flex-start"}
        spacing={4}
      >
        <HStack spacing={6}>
          <WrapItem>
            <Avatar size="xl" name={user?.fullName} src={user?.profileImage} />
          </WrapItem>
          <VStack alignItems={"flex-start"}>
            <input
              type="file"
              accept="image/x-png, image/gif, image/jpeg"
              onChange={onImageChange}
            />
            <button onClick={() => handleUpload(selectedFile?.name)}>
              {" "}
              Upload to S3
            </button>
            {/* <input
              type="file"
              className="choose-file"
              id="avatar"
              accept="image/x-png, image/gif, image/jpeg"
              name="avatar"
              style={{ color: chooseTextColor }}
              onChange={(e) => {
                const data = new FormData();
                data.append("profile", e.target.files[0]);
                setShowImage(URL.createObjectURL(e.target.files[0]));
                console.log("image Data", data);
                console.log("fontmada", data);
                dispatch(uploadUserProfileImage(data));
              }}
            /> */}
            <Text
              color={textColor}
              fontSize="14px"
              fontWeight="500"
              lineHeight="100%"
            >
              Allowed JPG or PNG. Max size of 2 MB
            </Text>
          </VStack>
        </HStack>
        <FormControl flexDirection={"column"} pt={2}>
          <Stack direction={{ base: "column", md: "row" }} width={"100%"}>
            <VStack
              width={{ base: "100%", md: "50%" }}
              alignItems={"flex-start"}
            >
              <FormLabel
                display="flex"
                ms="4px"
                fontSize="sm"
                fontWeight="500"
                color={textColor}
                name="amount"
              >
                Username
              </FormLabel>
              <InputGroup
                display={"flex"}
                flexDirection={"row"}
                alignItems={"center"}
              >
                <Input
                  isRequired={true}
                  isDisabled
                  variant="auth"
                  fontSize="sm"
                  ms={{ base: "0px", md: "0px" }}
                  type="number"
                  name="amount"
                  placeholder={user?.username}
                  mb="24px"
                  fontWeight="500"
                  size="lg"
                  bg={bgField}
                />
              </InputGroup>
            </VStack>

            <VStack
              width={{ base: "100%", md: "50%" }}
              alignItems={"flex-start"}
            >
              <FormLabel
                display="flex"
                ms="4px"
                fontSize="sm"
                fontWeight="500"
                color={textColor}
                name="amount"
              >
                Email
              </FormLabel>
              <InputGroup
                display={"flex"}
                flexDirection={"row"}
                alignItems={"center"}
              >
                <Input
                  variant="auth"
                  fontSize="sm"
                  ms={{ base: "0px", md: "0px" }}
                  type="email"
                  name="email"
                  placeholder={user?.email}
                  mb="24px"
                  fontWeight="500"
                  size="lg"
                  bg={bgField}
                  disabled={true}
                />
              </InputGroup>
            </VStack>
          </Stack>

          <Stack direction={{ base: "column", md: "row" }} width={"100%"}>
            <VStack
              width={{ base: "100%", md: "50%" }}
              alignItems={"flex-start"}
            >
              <FormLabel
                display="flex"
                ms="4px"
                fontSize="sm"
                fontWeight="500"
                color={textColor}
                name="fullName"
              >
                Full Name
              </FormLabel>
              <InputGroup
                display={"flex"}
                flexDirection={"row"}
                alignItems={"center"}
              >
                <Input
                  isRequired={true}
                  variant="auth"
                  fontSize="sm"
                  ms={{ base: "0px", md: "0px" }}
                  type="text"
                  name="fullName"
                  mb="24px"
                  fontWeight="500"
                  size="lg"
                  value={formData?.fullName}
                  onChange={changeHandler}
                />
              </InputGroup>
            </VStack>

            <VStack
              width={{ base: "100%", md: "50%" }}
              alignItems={"flex-start"}
            >
              <FormLabel
                display="flex"
                ms="4px"
                fontSize="sm"
                fontWeight="500"
                color={textColor}
                name="phoneNumber"
              >
                Phone No.
              </FormLabel>
              <InputGroup
                display={"flex"}
                flexDirection={"row"}
                alignItems={"center"}
              >
                <Input
                  isRequired={true}
                  variant="auth"
                  fontSize="sm"
                  ms={{ base: "0px", md: "0px" }}
                  type="number"
                  name="phoneNumber"
                  value={formData?.phoneNumber}
                  mb="24px"
                  fontWeight="500"
                  size="lg"
                  onChange={changeHandler}
                />
              </InputGroup>
            </VStack>
          </Stack>

          <Button
            fontSize="sm"
            variant="brand"
            fontWeight="500"
            w="100%"
            h="50"
            mb="24px"
            onClick={submitHandler}
            isLoading={loading}
            loadingText="Updating ..."
            colorScheme="teal"
          >
            Save Changes
          </Button>
          {/* Hey */}
        </FormControl>
        <Stack></Stack>
      </Stack>
    </HStack>
  );
};

export default EditProfile;
