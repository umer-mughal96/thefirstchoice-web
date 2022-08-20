import {
  Accordion,
  AccordionButton,
  AccordionItem,
  AccordionIcon,
  Textarea,
  AccordionPanel,
  Box,
  Button,
  Circle,
  Container,
  Divider,
  Flex,
  FormControl,
  Heading,
  HStack,
  Image,
  Input,
  Stack,
  Text,
  VStack,
  Link,
  UnorderedList,
  ListItem,
  Grid,
} from "@chakra-ui/react";
import React, { useCallback, useState } from "react";
// import AboutUs from "./components/AboutUs";

// new Imports to check! not cleared
import lottie from "lottie-web";
import { ArrowForwardIcon } from "@chakra-ui/icons";
import calclogo from "../../assets/img/landing/icons/calclogo.png";
import METAVEST from "../../assets/img/landing/METAVEST3X.jpg";
import MoneyMore from "../../assets/img/landing/MoneyMore.jpg";
import FIRSTSTEP from "../../assets/img/landing/icons/sign-up.svg";
import advantageBg from "../../assets/img/landing/advantage-bg.jpg";
import signupBg from "../../assets/img/landing/signup-bg.jpg";
import TEAM from "../../assets/img/landing/icons/TEAM.png";
import XRETURNS from "../../assets/img/landing/icons/3XRETURNS.png";
import comp from "../../assets/img/landing/icons/comp.png";
import referralImg from "../../assets/img/landing/referral-img.png";
import Convenient from "../../assets/img/landing/icons/Convenient.png";
import NoLimit from "../../assets/img/landing/icons/NoLimit.png";
import withdrwal from "../../assets/img/landing/icons/withdrwal.png";
import SmartPhone from "../../assets/img/landing/download-smart-phone.png";
import CalculatorsIcon from "../../assets/img/landing/icons/CalculatorsIcon.png";
import contactus from "../../assets/img/landing/contact-us.jpg";
import deposites from "../../assets/img/landing/icons/deposites.png";
import world from "../../assets/img/landing/icons/world.png";
import withdraw from "../../assets/img/landing/icons/withdraw.png";
import investors from "../../assets/img/landing/icons/investors.png";
import Header from "./components/header/Header";
import MobileHeader from "./components/mobileHeader";
import { loadFull } from "tsparticles";
import Lottie from "lottie-react";
import AboutBg from "../../assets/69760-currency.json";
import MobileBg from "../../assets/mobImg.json";
import MessageBg from "../../assets/messagebg.json";
import Maturity1 from "../../assets/img/landing/maturity1.png";
import Maturity2 from "../../assets/img/landing/maturity2.png";
import MaturityCross from "../../assets/img/landing/cross.png";
import RightArrowCard from "./components/RightArrowCard";
import { useHistory } from "react-router-dom";

const Index = () => {


  const [calObj, setCalObj] = useState({
    dailyProfit: 0,
    weeklyProfit: 0,
    monthlyProfit: 0,
  });
  const history = useHistory();

  const changeHandler = (e) => {
    console.log("calculator", e.target.value);
    if (e.target.value) {
      setCalObj({
        ...calObj,
        dailyProfit: ((e.target.value * 0.55) / 100).toFixed(3),
        weeklyProfit: ((e.target.value * 0.55 * 7) / 100).toFixed(3),
        monthlyProfit: ((e.target.value * 0.55 * 30) / 100).toFixed(3),
      });
    }
  };


  const particlesInit = useCallback(async (engine) => {
    console.log(engine);
    // you can initiate the tsParticles instance (engine) here, adding custom shapes or presets
    // this loads the tsparticles package bundle, it's the easiest method for getting everything ready
    // starting from v2 you can add only the features you need reducing the bundle size
    await loadFull(engine);
  }, []);
  const particlesLoaded = useCallback(async (container) => {
    await console.log(container);
  }, []);

  return (
    <>
      <Stack width={"100%"} display={{ base: "none", lg: "flex" }}>
        <Header />
      </Stack>
      <Stack
        width={"100%"}
        marginTop={"0px !important"}
        display={{ base: "flex", lg: "none" }}
      >
        <MobileHeader />
      </Stack>
      <Stack spacing={0} mt={"0px !important"}>
        {/* Hero Section */}
        <VStack
          width={"100%"}
          pt={"16"}
          px={{ base: "2", md: "20", lg: "32" }}
          bgColor={"#160847"}
          spacing={"0"}
          color={"white"}
        >
          {/* <Particles
            id="tsparticles"
            init={particlesInit}
            loaded={particlesLoaded}
            options={{
              background: {
                color: {
                  value: "none",
                },
              },
              fpsLimit: 120,
              interactivity: {
                events: {
                  onClick: {
                    enable: true,
                    mode: "push",
                  },
                  onHover: {
                    enable: true,
                    mode: "repulse",
                  },
                  resize: true,
                },
                modes: {
                  push: {
                    quantity: 4,
                  },
                  repulse: {
                    distance: 200,
                    duration: 0.4,
                  },
                },
              },
              particles: {
                color: {
                  value: "#ffffff",
                },
                links: {
                  color: "#ffffff",
                  distance: 150,
                  enable: true,
                  opacity: 0.5,
                  width: 1,
                },
                collisions: {
                  enable: true,
                },
                move: {
                  directions: "none",
                  enable: true,
                  outModes: {
                    default: "bounce",
                  },
                  random: false,
                  speed: 2,
                  straight: false,
                },
                number: {
                  density: {
                    enable: true,
                    area: 800,
                  },
                  value: 80,
                },
                opacity: {
                  value: 0.5,
                },
                shape: {
                  type: "circle",
                },
                size: {
                  value: { min: 1, max: 5 },
                },
              },
              detectRetina: true,
            }}
          /> */}
          <Heading
            fontSize={{ base: "1.8rem", md: "3.375rem", lg: "5.625rem" }}
            fontWeight={"light"}
            fontFamily={"system-ui"}
          >
            TAKE YOUR
          </Heading>
          <Heading
            color={"#f50"}
            py={"5"}
            fontSize={{ base: "1.8rem", md: "3.375rem", lg: "5.625rem" }}
            fontWeight={"700"}
            fontFamily={"system-ui"}
          >
            INVEST STARTEGY
          </Heading>
          <Heading
            fontSize={{ base: "1.8rem", md: "3.375rem", lg: "5.625rem" }}
            fontWeight={"400"}
            fontFamily={"system-ui"}
          >
            TO THE NEXT LEVEL
          </Heading>
          <Heading
            pb={"10"}
            pt={"5"}
            size={"md"}
            fontWeight={"400"}
            fontSize={{ base: "1.65rem" }}
            color={"#e4e2e2"}
            textAlign={"center"}
          >
            A Profitable platform for high-margin investment
          </Heading>
          <Button
            borderWidth={"2px"}
            borderColor={"#f50"}
            borderRadius={"3xl"}
            px={"3.188rem"}
            py={"1.5rem"}
            bgGradient="linear(to-r, #750075, #e40015)"
            _hover={{background: 'linear(to-r, #750075, #e40015)', opacity: '0.9'}}
              _active={{background: 'linear(to-r, #750075, #e40015)', opacity: '0.9'}}
          >
            GET STARTED NOW!
          </Button>
          <Stack
            direction={{ base: "column", md: "row" }}
            pt={"24"}
            pb={"10"}
            justifyContent={"space-between"}
            w={"full"}
            spacing={{ base: 10, md: 0 }}
          >
            <Stack
              direction={{ base: "column", lg: "row" }}
              justifyContent={{ base: "center", md: "space-between" }}
              alignItems={{ base: "center", md: "flex-end", lg: "normal" }}
              spacing={{ base: 10, md: 10 }}
              paddingRight={{ base: "0", md: "80px", lg: 0 }}
              width={{ base: "100%", md: "50%", lg: "45%" }}
            >
              <VStack>
                <Image src={deposites} />
                {/* <i className="ren-reguser"></i> */}
                <Heading fontSize={"2.5rem"}>0</Heading>
                <Text color={"#e15218"} fontSize={"1.125rem"}>
                  TOTAL $ DEPOSITS
                </Text>
              </VStack>
              <Divider
                className="Divider_vertical"
                borderColor={"white"}
                h={"24"}
                orientation="vertical"
                display={{ base: "none", lg: "flex" }}
              />
              <VStack>
                <Image src={world} />
                <Heading fontSize={"2.5rem"}>0</Heading>
                <Text color={"#e15218"} fontSize={"1.125rem"}>
                  COUNTRIES SUPPORTED
                </Text>
              </VStack>
            </Stack>
            <Divider
              className="Divider_vertical"
              borderColor={"white"}
              h={"24"}
              orientation="vertical"
              display={{ base: "none", lg: "flex" }}
            />

            <Stack
              direction={{ base: "column", lg: "row" }}
              justifyContent={{ base: "center", md: "space-between" }}
              paddingLeft={{ base: "0", md: "80px", lg: 0 }}
              spacing={10}
              alignItems={{ base: "center", md: "flex-start", lg: "normal" }}
              width={{ base: "100%", md: "50%", lg: "45%" }}
            >
              <VStack>
                <Image src={withdraw} />
                <Heading fontSize={"2.5rem"}>0</Heading>
                <Text color={"#e15218"} fontSize={"1.125rem"}>
                  TOTAL $ WITHDRAW
                </Text>
              </VStack>
              <Divider
                className="Divider_vertical"
                borderColor={"white"}
                h={"24"}
                orientation="vertical"
                display={{ base: "none", lg: "flex" }}
              />
              <VStack>
                <Image src={investors} />
                <Heading fontSize={"2.5rem"}>0</Heading>
                <Text color={"#e15218"} fontSize={"1.125rem"}>
                  ACTIVE INVESTORS DAILY
                </Text>
              </VStack>
            </Stack>
          </Stack>
        </VStack>
        {/* Hero Section */}
        <Stack
          direction={{ base: "column", lg: "row" }}
          w={"full"}
          py={"10"}
          px={{ base: "4", md: "28", lg: "32" }}
          bgColor={"#313a87"}
          spacing={{ md: "10", lg: "0" }}
          color={"white"}
        >
          <Stack direction={{ base: "row" }} width={"100%"}>
            {/* <Box > */}
            <Image
              src={calclogo}
              width={"100px"}
              height={"70px"}
              pr={"10"}
              display={{ base: "none", md: "flex" }}
            />
            {/* </Box> */}
            <VStack
              alignItems={{ base: "center", md: "flex-start" }}
              width={"100%"}
            >
              <Text>Enter Investment Amount</Text>
              <Input
                placeholder={"$500"}
                bgColor={"#272e71"}
                borderColor={"#8389b7"}
                borderWidth={"1px"}
                borderRadius={"full"}
                py={"7"}
                color={"white"}
                type={"number"}
                onChange={changeHandler}
              />
            </VStack>
          </Stack>

          <Stack
            direction={{ base: "column", md: "row" }}
            width={"100%"}
            alignItems={"center"}
            justifyContent={"space-between"}
            pl={{ md: "0", lg: "20" }}
            py={{ base: "6", md: "0" }}
          >
            <VStack textAlign={"center"}>
              <span className="counter calculator-result-daily daily">
                ${calObj.dailyProfit}
              </span>
              <Text mt={"0"} pt={"0"}>
                DAILY PROFIT
              </Text>
            </VStack>
            <VStack>
              <span className="counter calculator-result-daily daily">
                ${calObj.weeklyProfit}
              </span>
              <Text mt={"0"} pt={"0"}>
                WEEKLY PROFIT
              </Text>
            </VStack>
            <VStack>
              <span className="counter calculator-result-daily daily">
                ${calObj.monthlyProfit}
              </span>
              <Text mt={"0"} pt={"0"}>
                MONTHLY PROFIT
              </Text>
            </VStack>
          </Stack>
        </Stack>
        {/* 2nd section End */}
        <Stack
          color={"#000000"}
          direction={{ base: "column", lg: "row" }}
          spacing={{ base: "10", lg: "0" }}
          pl={{ base: "", lg: "32" }}
          py={"10"}
          px={{ base: "4", md: "8" }}
          background={"white"}
          alignItems={"flex-start"}
        >
          <VStack
            display={{ base: "none", md: "flex" }}
            width={{ base: "", md: "100%", lg: "52%" }}
            alignItems={"flex-start"}
          >
            <HStack>
              <Text
                color={"#1d193b"}
                fontSize={{ base: "1.25rem", md: "1.5rem" }}
                fontWeight={"600"}
              >
                WELCOME TO{" "}
              </Text>
              <Text
                color={"#ff5500"}
                fontSize={{ base: "1.25rem", md: "1.5rem" }}
                fontWeight={"600"}
              >
                THE FIRSTCHOICE
              </Text>
            </HStack>
            {/* <h2 className="about-subtitle">A few words About Us</h2> */}
            <Heading
              className="about-subtitle"
              fontSize={{ base: "2.25rem" }}
              fontWeight={{ md: "700" }}
            >
              A few words About Us
            </Heading>
            <Text>
              We exist to give Investors like you – who see opportunities where
              others don’t – earn profit from thousands of financial markets.
            </Text>
            <Text>
              We are a team of expert and experienced traders. In contrast to a
              single-source investment model, we diversify investments in
              multiple sources of income. Our expert traders and trusted Bots
              have proven strategies of 100% risk-free trades. Your success is
              important to us. So we’re on hand to help you achieve your profit
              goals, right from the moment you join. We distribute investment
              in:
            </Text>
            <VStack px={"10"} py={"5"} alignItems={"flex-start"}>
              <Text>1. Gold & Stocks trading.</Text>
              <Text>2. Forex Trading</Text>
              <Text>3. Crypto trading </Text>
            </VStack>
            <Text>
              The First Choice brand is authorized and regulated in the
              financial hub of United Kingdom. If you want to give us feedback
              please send an email at info@thefirstchoice.com.
            </Text>
            <Stack
              direction={"row"}
              justifyContent={"space-between"}
              w={"full"}
              pt={"20"}
            >
              <VStack width={"185px"}>
                <Box
                  className=""
                  borderColor={"#dcd5f7"}
                  borderWidth={"1.5px"}
                  p={"2"}
                  borderRadius={"full"}
                >
                  <Circle size="70px" className={"icon-box"} color="white">
                    <i className="fa-solid fa-chart-line"></i>
                  </Circle>
                </Box>

                <Text
                  color={"#323639"}
                  fontSize={"1.25rem"}
                  fontWeight={"600"}
                  textAlign={"center"}
                >
                  EXPERT TRADERS
                </Text>
              </VStack>
              <VStack width={"185px"}>
                <Box
                  className=""
                  borderColor={"#dcd5f7"}
                  borderWidth={"1.5px"}
                  p={"2"}
                  borderRadius={"full"}
                >
                  <Circle size="70px" className={"bg-ex"} color="white">
                    {/* <PhoneIcon /> */}
                    <i className="fa-solid fa-chart-line"></i>
                  </Circle>
                </Box>
                <Text
                  color={"#323639"}
                  fontSize={"1.25rem"}
                  fontWeight={"600"}
                  textAlign={"center"}
                >
                  WITHDRAWALS
                  <br/>
                  <span style={{fontSize: '1rem'}}>(twice a month)</span>
                </Text>
              </VStack>
              <VStack width={"185px"}>
                <Box
                  className=""
                  borderColor={"#dcd5f7"}
                  borderWidth={"1.5px"}
                  p={"2"}
                  borderRadius={"full"}
                >
                  <Circle size="70px" className={"bg-security"} color="white">
                    {/* <PhoneIcon /> */}
                    <i className="fa-solid fa-chart-line"></i>
                  </Circle>
                </Box>
                <Text
                  color={"#323639"}
                  fontSize={"1.25rem"}
                  fontWeight={"600"}
                  textAlign={"center"}
                >
                  2X RETURNS
                </Text>
              </VStack>
            </Stack>
            <Stack
              direction={"row"}
              justifyContent={"space-between"}
              w={"full"}
              pt={"20"}
            >
              <VStack width={"185px"}>
                <Box
                  className=""
                  borderColor={"#dcd5f7"}
                  borderWidth={"1.5px"}
                  p={"2"}
                  borderRadius={"full"}
                >
                  <Circle size="70px" className={"bg-trans"} color="white">
                    {/* <PhoneIcon /> */}
                    <i className="fa-solid fa-chart-line"></i>
                  </Circle>
                </Box>
                <Text
                  color={"#323639"}
                  fontSize={"1.25rem"}
                  fontWeight={"600"}
                  textAlign={"center"}
                >
                  REFERRAL INCOME
                </Text>
              </VStack>
              <VStack width={"185px"}>
                <Box
                  className=""
                  borderColor={"#dcd5f7"}
                  borderWidth={"1.5px"}
                  p={"2"}
                  borderRadius={"full"}
                >
                  <Circle size="70px" className={"bg-simple"} color="white">
                    {/* <PhoneIcon /> */}
                    <i className="fa-solid fa-chart-line"></i>
                  </Circle>
                </Box>
                <Text
                  color={"#323639"}
                  fontSize={"1.25rem"}
                  fontWeight={"600"}
                  textAlign={"center"}
                >
                  RISK FREE STRATEGY
                </Text>
              </VStack>
              <VStack width={"185px"}>
                <Box
                  className=""
                  borderColor={"#dcd5f7"}
                  borderWidth={"1.5px"}
                  p={"2"}
                  borderRadius={"full"}
                >
                  <Circle size="70px" className={"bg-com"} color="white">
                    {/* <PhoneIcon /> */}
                    <i className="fa-solid fa-chart-line"></i>
                  </Circle>
                </Box>
                <Text
                  color={"#323639"}
                  fontSize={"1.25rem"}
                  fontWeight={"600"}
                  textAlign={"center"}
                >
                  TRANSPARENT PROCESS
                </Text>
              </VStack>
            </Stack>
          </VStack>

          {/* for mobile view */}

          <VStack
            width={"100%"}
            display={{ base: "flex", md: "none" }}
            alignItems={"flex-start"}
          >
            <HStack>
              <Text
                color={"#1d193b"}
                fontSize={{ base: "1.25rem", md: "1.5rem" }}
                fontWeight={"600"}
              >
                WELCOME TO{" "}
              </Text>
              <Text
                color={"#ff5500"}
                fontSize={{ base: "1.25rem", md: "1.5rem" }}
                fontWeight={"600"}
              >
                THE FIRSTCHOICE
              </Text>
            </HStack>
            <Heading
              className="about-subtitle"
              fontSize={{ base: "2.25rem" }}
              fontWeight={{ md: "700" }}
            >
              A few words About Us
            </Heading>
            <Text>
              We exist to give Investors like you – who see opportunities where
              others don’t – earn profit from thousands of financial markets.
            </Text>
            <Text>
              We are a team of expert and experienced traders. In contrast to a
              single-source investment model, we diversify investments in
              multiple sources of income. Our expert traders and trusted Bots
              have proven strategies of 100% risk-free trades. Your success is
              important to us. So we’re on hand to help you achieve your profit
              goals, right from the moment you join. We distribute investment
              in:
            </Text>
            <VStack px={"10"} py={"5"} alignItems={"flex-start"}>
              <Text>1. Gold & Stocks trading.</Text>
              <Text>2. Forex Trading</Text>
              <Text>3. Crypto trading </Text>
            </VStack>
            <Text>
              The First Choice brand is authorized and regulated in the
              financial hub of United Kingdom. If you want to give us feedback
              please send an email at info@thefirstchoice.com.
            </Text>
            <Stack
              direction={"row"}
              justifyContent={"space-between"}
              w={"full"}
              pt={"10"}
            >
              <VStack width={"185px"}>
                <Box
                  className=""
                  borderColor={"#dcd5f7"}
                  borderWidth={"1.5px"}
                  p={"2"}
                  borderRadius={"full"}
                >
                  <Circle size="70px" className={"icon-box"} color="white">
                    <i className="fa-solid fa-chart-line"></i>
                  </Circle>
                </Box>

                <Text
                  color={"#323639"}
                  fontSize={"1.25rem"}
                  fontWeight={"600"}
                  textAlign={"center"}
                >
                  EXPERT TRADERS
                </Text>
              </VStack>
              <VStack width={"185px"}>
                <Box
                  className=""
                  borderColor={"#dcd5f7"}
                  borderWidth={"1.5px"}
                  p={"2"}
                  borderRadius={"full"}
                >
                  <Circle size="70px" className={"bg-ex"} color="white">
                    {/* <PhoneIcon /> */}
                    <i className="fa-solid fa-chart-line"></i>
                  </Circle>
                </Box>
                <Text
                  color={"#323639"}
                  fontSize={"1.25rem"}
                  fontWeight={"600"}
                  textAlign={"center"}
                >
                  2/30 WITHDRAWLS
                </Text>
              </VStack>
            </Stack>
            <Stack
              direction={"row"}
              justifyContent={"space-between"}
              w={"full"}
              pt={"20"}
            >
              <VStack width={"185px"}>
                <Box
                  className=""
                  borderColor={"#dcd5f7"}
                  borderWidth={"1.5px"}
                  p={"2"}
                  borderRadius={"full"}
                >
                  <Circle size="70px" className={"bg-security"} color="white">
                    {/* <PhoneIcon /> */}
                    <i className="fa-solid fa-chart-line"></i>
                  </Circle>
                </Box>
                <Text
                  color={"#323639"}
                  fontSize={"1.25rem"}
                  fontWeight={"600"}
                  textAlign={"center"}
                >
                  2XRETURNS
                </Text>
              </VStack>
              <VStack width={"185px"}>
                <Box
                  className=""
                  borderColor={"#dcd5f7"}
                  borderWidth={"1.5px"}
                  p={"2"}
                  borderRadius={"full"}
                >
                  <Circle size="70px" className={"bg-trans"} color="white">
                    {/* <PhoneIcon /> */}
                    <i className="fa-solid fa-chart-line"></i>
                  </Circle>
                </Box>
                <Text
                  color={"#323639"}
                  fontSize={"1.25rem"}
                  fontWeight={"600"}
                  textAlign={"center"}
                >
                  REFERRAL INCOME
                </Text>
              </VStack>
            </Stack>

            <Stack
              direction={"row"}
              justifyContent={"space-between"}
              w={"full"}
              pt={"10"}
            >
              <VStack width={"185px"}>
                <Box
                  className=""
                  borderColor={"#dcd5f7"}
                  borderWidth={"1.5px"}
                  p={"2"}
                  borderRadius={"full"}
                >
                  <Circle size="70px" className={"bg-simple"} color="white">
                    {/* <PhoneIcon /> */}
                    <i className="fa-solid fa-chart-line"></i>
                  </Circle>
                </Box>
                <Text
                  color={"#323639"}
                  fontSize={"1.25rem"}
                  fontWeight={"600"}
                  textAlign={"center"}
                >
                  RISK FREE STRATEGY
                </Text>
              </VStack>
              <VStack width={"185px"}>
                <Box
                  className=""
                  borderColor={"#dcd5f7"}
                  borderWidth={"1.5px"}
                  p={"2"}
                  borderRadius={"full"}
                >
                  <Circle size="70px" className={"bg-com"} color="white">
                    {/* <PhoneIcon /> */}
                    <i className="fa-solid fa-chart-line"></i>
                  </Circle>
                </Box>
                <Text
                  color={"#323639"}
                  fontSize={"1.25rem"}
                  fontWeight={"600"}
                  textAlign={"center"}
                >
                  TRANSPARENT PROCESS
                </Text>
              </VStack>
            </Stack>
          </VStack>

          <VStack width={{ base: "100%", md: "100%", lg: "48%" }}>
            {/* <Image src={METAVEST} w={"full"} h={"684px"} /> */}
            <Lottie animationData={AboutBg} loop={true} />
          </VStack>
        </Stack>

        {/* advantage-section  */}
        <VStack
          className="advantage-section"
          bgRepeat={"no-repeat"}
          bgSize={"cover"}
          position={"relative"}
          alignItems={"flex-start"}
          py={"10"}
          px={{ base: "2", md: "10", lg: "32" }}
          overFlow={"hidden"}
        >
          <Heading color={"#fb9516"} fontSize={"30px"}>
            MATURITY OF ACCOUNT
          </Heading>
          <Text>
            Account Matures when inome received is 2-times of capital investment
          </Text>

          <Stack
            direction={{ base: "column", md: "row" }}
            width={"100%"}
            px={4}
            py={10}
            justifyContent={"space-evenly"}
            alignItems={"center"}
          >
            <VStack>
              <Image src={Maturity1} width={"70px"} />
              <Heading color={"#fb9516"} fontSize={"24px"} fontWeight={"600"}>
                X
              </Heading>
            </VStack>

            <Text fontSize={"3rem"} fontWeight={"light"}>
              +
            </Text>

            <VStack>
              <Image src={Maturity2} width={"120px"} />
              <Heading color={"#fb9516"} fontSize={"24px"} fontWeight={"600"}>
                ALL TYPE OF INCOME
              </Heading>
            </VStack>

            <Text fontSize={"3rem"}>=</Text>

            <VStack>
              <Image src={Maturity1} width={"120px"} />
              <Heading color={"#fb9516"} fontSize={"24px"} fontWeight={"600"}>
                2X
              </Heading>
              <Text color={"#fb9516"}>(Including capital amount)</Text>
            </VStack>

            <Text fontSize={"3rem"}>if</Text>

            <VStack>
              <Image src={MaturityCross} width={"60px"} />
              <Heading color={"#fb9516"} fontSize={"24px"} fontWeight={"600"}>
                INACTIVE
              </Heading>
              <Text color={"#fb9516"}>
                (No More Income) Activate By Adding Funds
              </Text>
            </VStack>
          </Stack>

          <Text>
            Note: at maturity, the account will be inactive for income only,
            TheFirstchoice ecosystem transaction will remain active
          </Text>
          <VStack pt={"20"} alignItems={"flex-starts"} width={"100%"} px={2}>
            <Heading color={"#fb9516"} fontSize={"30px"}>
              THE FIRSTCHOICE ROADMAP OF SUCCESS
            </Heading>
            <Text>Success start with proper plan</Text>

            <Grid
              templateColumns={{
                base: "repeat(1, 1fr)",
                md: "repeat(3, 1fr)",
                lg: "repeat(3, 1fr)",
                xl: "repeat(4, 1fr)",
              }}
              gap={"40px"}
              pl={{ base: "20", md: "0" }}
              py={4}
            >
              <Stack direction={"column"}>
                <RightArrowCard cardBg={"#FB9516"} cardDate={"Sep 2022"} />
                <UnorderedList display={"flex"} flexDirection={"column"}>
                  <ListItem>ROI in Investment</ListItem>
                  <ListItem>Referral Program</ListItem>
                </UnorderedList>
              </Stack>
              <Stack direction={"column"}>
                <RightArrowCard cardBg={"#E01A50"} cardDate={"April 2023"} />
                <UnorderedList display={"flex"} flexDirection={"column"}>
                  <ListItem>Launch TRC20 Token</ListItem>
                  <ListItem>Member get 1 TRC20 against $1 of incom</ListItem>
                </UnorderedList>
              </Stack>
              <Stack direction={"column"}>
                <RightArrowCard cardBg={"#FFC107"} cardDate={"Oct 2023"} />
                <UnorderedList display={"flex"} flexDirection={"column"}>
                  <ListItem>List TRC20 In Multiple exchanges</ListItem>
                  <ListItem>
                    Buy ,Sell and Trade TRC20 in digital exchanges
                  </ListItem>
                </UnorderedList>
              </Stack>
              <Stack direction={"column"}>
                <RightArrowCard cardBg={"#28A745"} cardDate={"Jan 2024"} />
                <UnorderedList display={"flex"} flexDirection={"column"}>
                  <ListItem>Launch TRC20 ecosystem</ListItem>
                  <ListItem>Ecommerce Platform</ListItem>
                </UnorderedList>
              </Stack>
              <Stack direction={"column"}>
                <RightArrowCard cardBg={"#FD7E14"} cardDate={"July 2024"} />
                <UnorderedList display={"flex"} flexDirection={"column"}>
                  <ListItem>Gaming</ListItem>
                  <ListItem>Ecommerce Platform</ListItem>
                </UnorderedList>
              </Stack>
            </Grid>
          </VStack>
        </VStack>
        {/* advantage-section  */}

        {/* Money More Smartly */}
        <VStack
          bgImage={MoneyMore}
          bgSize={"cover"}
          //   h={"687px"}
          color={"#1d193b"}
        >
          <VStack
            w={"full"}
            px={{ base: 4, md: 16, lg: "230px" }}
            spacing={"100px"}
          >
            <Container
              w="100%"
              textAlign={"center"}
              pt={"20"}
              px={{ base: "0", md: "8" }}
            >
              <Text color={"#1d193b"} fontSize={"1.5rem"} fontWeight={"600"}>
                How You Can Invest Your
              </Text>
              <h2 className="invest-subtitle">Money More Smartly</h2>
              <Text fontSize={"1.125rem"}>
                It’s a simple way to start invest.You don’t need a deep wallet
                to start behoof. Pick an amount you can afford, and build your
                behoof over time.
              </Text>
            </Container>
            <Stack
              direction={{ base: "column", md: "row" }}
              w={"100%"}
              justifyContent={"space-between"}
            >
              <VStack pt={{ md: "0", lg: "50px" }}>
                <Box className="back-side">
                  <Image src={FIRSTSTEP} boxSizing={"130px"} />
                </Box>
                <Text color={"#1d193b"} fontWeight={"300"} fontSize={".875rem"}>
                  FIRST STEP <ArrowForwardIcon />{" "}
                </Text>
                <Text fontSize={"1.25rem"} color={"#e15218"} fontWeight={"600"}>
                  SIGN UP
                </Text>
              </VStack>
              <VStack pt={{ md: "60px", lg: "0" }}>
                <Box className="back-side">
                  <Image src={FIRSTSTEP} boxSizing={"130px"} />
                </Box>
                <Text color={"#1d193b"} fontWeight={"300"} fontSize={".875rem"}>
                  SECOND STEP <ArrowForwardIcon />{" "}
                </Text>
                <Text fontSize={"1.25rem"} color={"#e15218"} fontWeight={"600"}>
                  MAKE A DEPOSIT
                </Text>
              </VStack>
              <VStack pt={{ md: "0", lg: "80px" }}>
                <Box className="back-side">
                  <Image src={FIRSTSTEP} boxSizing={"130px"} />
                </Box>
                <Text color={"#1d193b"} fontWeight={"300"} fontSize={".875rem"}>
                  THIRD STEP <ArrowForwardIcon />{" "}
                </Text>
                <Text fontSize={"1.25rem"} color={"#e15218"} fontWeight={"600"}>
                  WITHDRAW
                </Text>
              </VStack>
            </Stack>
          </VStack>
        </VStack>
        {/* Money More Smartly */}

        {/* ADVANTAGE */}
        <VStack
          className="advantage-section"
          bgImage={advantageBg}   
          bgRepeat={"no-repeat"}
          bgSize={"cover"}
          position={"relative"}
        >
          <VStack width={'100%'} px={{ base: "20px", lg: "40px" }} py={"50px"} spacing={4} background={'linear-gradient(45deg, #2b108e, transparent)'}>
          <Heading fontSize={"1.5rem"} fontWeight={"600"}>
            Our Biggest
          </Heading>
          <h2 className="invest-subtitle">ADVANTAGE</h2>
          <Stack
            direction={{ base: "column", md: "row" }}
            px={{ base: "0", lg: "32" }}
            w={"full"}
            justifyContent={"space-between"}
            pt={6}
            mb={"10"}
            spacing={6}
          >
            <VStack>
              <Image src={TEAM} />
              <Text
                fontSize={{ md: "1.3rem", lg: "1.5rem" }}
                fontWeight={"500"}
              >
                PROFESSIONAL TEAM
              </Text>
            </VStack>
            <VStack>
              <Image src={XRETURNS} />
              <Text
                fontSize={{ md: "1.3rem", lg: "1.5rem" }}
                fontWeight={"500"}
              >
                2XRETURNS
              </Text>
            </VStack>
            <VStack>
              <Image src={comp} />
              <Text
                fontSize={{ md: "1.3rem", lg: "1.5rem" }}
                fontWeight={"500"}
              >
                100% RISK FREE PLAN
              </Text>
            </VStack>
          </Stack>
          </VStack>
        </VStack>
        {/* ADVANTAGE */}

        {/* AN AFFILIATE PARTNER */}

        <VStack
          color={"#1d193b"}
          px={{ base: "0", md: "0", lg: "32" }}
          background={"white"}
        >
          <Container width="100%" textAlign={"center"} pt={"20"}>
            <Text color={"#1d193b"} fontSize={"1.5rem"} fontWeight={"600"}>
              What You’ll Get As
            </Text>
            <h2 className="invest-subtitle">AN AFFILIATE PARTNER</h2>
            <Text fontSize={"1.125rem"}>
              We give you the opportunity to earn money by recommending our Plan
              to others. Create posts on online forums and social networks.
              Remember to use the referral link. Build your structure and
              receive a commission from ten levels whenever someone earns a
              profit in your downline. Earnings from the affiliate program are
              immediately available in the account balance. You can invest or
              withdraw funds at any time.
            </Text>
            <Button
              borderWidth={"2px"}
              borderColor={"#f50"}
              borderRadius={"3xl"}
              px={"2.188rem"}
              py={"1.3rem"}
              color={"white"}
              my={"10"}
              bgGradient="linear(to-r, #750075, #e40015)"
              _hover={{background: 'linear(to-r, #750075, #e40015)', opacity: '0.9'}}
              _active={{background: 'linear(to-r, #750075, #e40015)', opacity: '0.9'}}
            >
              I WANT TO JOIN
            </Button>
          </Container>
          <Stack
            direction={{ base: "column", md: "row" }}
            boxShadow={"0 0.688rem 1.375rem 0 #23232314"}
            w={"full"}
            px={"3"}
            pb={"5"}
            pl={{ md: "60px", lg: "0" }}
          >
            <Image src={referralImg} display={{ base: "none", md: "block" }} />
            <VStack
              alignItems={"flex-start"}
              w={"full"}
              pl={{ base: "0", md: "6", lg: "10" }}
            >
              <Text color={"#f50"} fontSize={{ md: "1.25rem", lg: "1.5rem" }}>
                REFERRAL COMMISSION AND
              </Text>
              <Heading fontSize={{ md: "2.5rem", lg: "3.125rem" }}>
                MEMBERSHIP LEVEL
              </Heading>
              <Text pr={"30px"}>
                Refferal Commmission and Membership Levels are of 10 levels as
                below
              </Text>
              {/* <Image sc={membershipLevel} w={'full'} h={'full'} /> */}
              <Stack
                direction={{ base: "column", lg: "row" }}
                justifyContent={"space-between"}
                alignItems={{ base: "center", md: "normal" }}
                w={"full"}
              >
                <Stack direction={{ base: "row", lg: "column" }} spacing={"0"}>
                  <HStack
                    border={"1px"}
                    borderColor={"#d6d7d7"}
                    px={"5"}
                    py={"2"}
                    alignItems={"center"}
                  >
                    <i className="fa-solid fa-user icon__"></i>
                    <VStack>
                      <span className="percentage">10%</span>
                      <Text pt={"0"} mt={"0"}>
                        DIRECT <br /> REFERRAL
                      </Text>
                    </VStack>
                  </HStack>
                  <HStack
                    border={"1px"}
                    borderColor={"#d6d7d7"}
                    px={"5"}
                    py={"2"}
                    alignItems={"center"}
                  >
                    <i className="fa-solid fa-user icon__"></i>
                    <VStack>
                      <span className="percentage">5%</span>
                      <Text pt={"0"} mt={"0"}>
                        LEVEL 1
                      </Text>
                    </VStack>
                  </HStack>
                </Stack>
                <Stack direction={{ base: "row", lg: "column" }} spacing={"0"}>
                  <HStack
                    border={"1px"}
                    borderColor={"#d6d7d7"}
                    px={"5"}
                    py={"2"}
                    alignItems={"center"}
                  >
                    <i className="fa-solid fa-user icon__"></i>
                    <VStack>
                      <span className="percentage">4%</span>
                      <Text pt={"0"} mt={"0"}>
                        LEVEL 2
                      </Text>
                    </VStack>
                  </HStack>
                  <HStack
                    border={"1px"}
                    borderColor={"#d6d7d7"}
                    px={"5"}
                    py={"2"}
                    alignItems={"center"}
                  >
                    <i className="fa-solid fa-user icon__"></i>
                    <VStack>
                      <span className="percentage">3%</span>
                      <Text pt={"0"} mt={"0"}>
                        LEVEL 3
                      </Text>
                    </VStack>
                  </HStack>
                </Stack>
                <Stack direction={{ base: "row", lg: "column" }} spacing={"0"}>
                  <HStack
                    border={"1px"}
                    borderColor={"#d6d7d7"}
                    px={"5"}
                    py={"2"}
                    alignItems={"center"}
                  >
                    <i className="fa-solid fa-user icon__"></i>
                    <VStack>
                      <span className="percentage">2%</span>
                      <Text pt={"0"} mt={"0"}>
                        LEVEL 4
                      </Text>
                    </VStack>
                  </HStack>
                  <HStack
                    border={"1px"}
                    borderColor={"#d6d7d7"}
                    px={"5"}
                    py={"2"}
                    alignItems={"center"}
                  >
                    <i className="fa-solid fa-user icon__"></i>
                    <VStack>
                      <span className="percentage">1%</span>
                      <Text pt={"0"} mt={"0"}>
                        LEVEL 5
                      </Text>
                    </VStack>
                  </HStack>
                </Stack>
                <Stack direction={{ base: "row", lg: "column" }} spacing={"0"}>
                  <HStack
                    border={"1px"}
                    borderColor={"#d6d7d7"}
                    px={"5"}
                    py={"2"}
                    alignItems={"center"}
                  >
                    <i className="fa-solid fa-user icon__"></i>
                    <VStack>
                      <span className="percentage">1%</span>
                      <Text pt={"0"} mt={"0"}>
                        LEVEL 6
                      </Text>
                    </VStack>
                  </HStack>
                  <HStack
                    border={"1px"}
                    borderColor={"#d6d7d7"}
                    px={"5"}
                    py={"2"}
                    alignItems={"center"}
                  >
                    <i className="fa-solid fa-user icon__"></i>
                    <VStack>
                      <span className="percentage">1%</span>
                      <Text pt={"0"} mt={"0"}>
                        LEVEL 7
                      </Text>
                    </VStack>
                  </HStack>
                </Stack>
                <Stack direction={{ base: "row", lg: "column" }} spacing={"0"}>
                  <HStack
                    border={"1px"}
                    borderColor={"#d6d7d7"}
                    px={"5"}
                    py={"2"}
                    alignItems={"center"}
                  >
                    <i className="fa-solid fa-user icon__"></i>
                    <VStack>
                      <span className="percentage">1%</span>
                      <Text pt={"0"} mt={"0"}>
                        LEVEL 8
                      </Text>
                    </VStack>
                  </HStack>
                  <HStack
                    border={"1px"}
                    borderColor={"#d6d7d7"}
                    px={"5"}
                    py={"2"}
                    alignItems={"center"}
                  >
                    <i className="fa-solid fa-user icon__"></i>
                    <VStack>
                      <span className="percentage">1%</span>
                      <Text pt={"0"} mt={"0"}>
                        LEVEL 9
                      </Text>
                    </VStack>
                  </HStack>
                </Stack>
              </Stack>
            </VStack>
          </Stack>
        </VStack>

        {/* AN AFFILIATE PARTNER */}

        {/* Convenient Money */}
        <VStack
          px={{ base: "4", md: "10", lg: "28" }}
          bg={"white"}
          spacing={{ md: 10, lg: 0 }}
        >
          <Container maxW="3xl" textAlign={"center"} pt={"20"}>
            <Text
              color={"#1d193b"}
              fontSize={{ base: "1.25rem", lg: "1.5rem" }}
              fontWeight={"600"}
            >
              Convenient Money
            </Text>
            {/* <h2 className="invest-subtitle">DEPOSIT & WITHDRAWAL</h2> */}
            <Heading
              className="invest-subtitle"
              fontSize={{ base: "2.25rem" }}
              fontWeight={{ md: "700" }}
            >
              DEPOSIT & WITHDRAWAL
            </Heading>
            <Text fontSize={{ base: "1rem", lg: "1.125rem" }} color={"#3F3C57"}>
              Depositing or withdrawing money is simple. We only accept USDT
              payments to ensure that you pay minimum transaction fees all over
              the world and can withdraw cash at any time.
            </Text>
          </Container>
          <Stack
            direction={{ base: "column", md: "row" }}
            color={"#1d193b"}
            w={"full"}
            justifyContent={"space-between"}
          >
            <VStack flex={"1"} alignItems={"flex-start"}>
              <Image src={Convenient} boxSize={"450px"} />
            </VStack>
            <VStack flex={"1"}>
              <HStack
                borderColor={"#ddd"}
                borderWidth={"1px"}
                w={"full"}
                py={{ base: "6", md: "10" }}
                px={{ base: "2", md: "5" }}
              >
                <Image src={NoLimit} />
                <VStack textAlign={"left"} alignItems={"flex-start"}>
                  <Text
                    fontSize={{ md: "1.1rem", lg: "1.75rem" }}
                    fontWeight={"600"}
                  >
                    WITHDRAWL LIMIT
                  </Text>
                  <Text fontSize={{ md: "0.875rem", lg: "" }}>
                    Unlimited maximum withdrawl amount
                  </Text>
                </VStack>
              </HStack>
              <HStack
                borderColor={"#ddd"}
                borderWidth={"1px"}
                w={"full"}
                py={{ base: "6", md: "10" }}
                px={{ base: "2", md: "5" }}
              >
                <Image src={withdrwal} />
                <VStack textAlign={"left"} alignItems={"flex-start"}>
                  <Text
                    fontSize={{ md: "1.1rem", lg: "1.75rem" }}
                    fontWeight={"600"}
                  >
                    WITHDRAWL IN TWICE A MONTH
                  </Text>
                  <Text fontSize={{ md: "0.875rem", lg: "" }}>
                    Deposit – instantaneous
                  </Text>
                </VStack>
              </HStack>
            </VStack>
          </Stack>
        </VStack>
        {/* Convenient Money */}

        {/* OUR SMART APP */}

        <Stack
          direction={{ base: "column", md: "row" }}
          color={"#1d193b"}
          w={"full"}
          bg={"white"}
          pt={{ md: "10", lg: 0 }}
          px={4}
          py={10}
        >
          <VStack alignItems={"flex-start"} pl={{ md: "16", lg: "32" }}>
            <Text
              fontSize={{ base: "1.25rem", md: "1rem", lg: "1.5rem" }}
              fontWeight={"600"}
              color={"#1d193b"}
            >
              Learn, Plan, Invest in our app{" "}
            </Text>
            {/* <h2 className="invest-subtitle">OUR SMART APP</h2> */}
            <Heading className="invest-subtitle" fontSize={{ md: "2.25rem" }}>
              OUR SMART APP
            </Heading>
            <Text fontSize={{ base: "1rem", md: "1.125rem" }}>
              Our application is a set of tools designed to facilitate making
              money.
            </Text>
            <HStack>
              <Image src={CalculatorsIcon} />
              <Text
                fontSize={{ base: "1rem", lg: "1.25rem" }}
                fontWeight={"600"}
              >
                Calculators to plan your investments
              </Text>
            </HStack>
            <HStack>
              <Image src={CalculatorsIcon} />
              <Text
                fontSize={{ base: "1rem", lg: "1.25rem" }}
                fontWeight={"600"}
              >
                100% paperless process to invest in the best funds
              </Text>
            </HStack>
            <HStack>
              <Image src={CalculatorsIcon} />
              <Text
                fontSize={{ base: "1rem", lg: "1.25rem" }}
                fontWeight={"600"}
              >
                Dashboard to track your progress
              </Text>
            </HStack>
          </VStack>
          <VStack alignItems={"flex-end"} >
            {/* <Image src={SmartPhone} w={"full"} /> */}
            <Lottie animationData={MobileBg} style={{maxHeight: '500px', width: '100%'}} loop={true} />
          </VStack>
        </Stack>

        {/* OUR SMART APP */}

        {/* Got Any Questions */}

        <VStack
          color={"#1d193b"}
          w={"full"}
          px={{ base: "4", md: "16", lg: "32" }}
          bg={"white"}
        >
          <Container maxW="3xl" textAlign={"center"} pt={"20"}>
            <Text color={"#1d193b"} fontSize={"1.5rem"} fontWeight={"600"}>
              Got Any Questions
            </Text>
            <h2 className="invest-subtitle">WE'VE GOT ANSWERS</h2>
          </Container>
          <Button
            borderWidth={"2px"}
            borderColor={"#f50"}
            borderRadius={"3xl"}
            px={"2.188rem"}
            py={"1.3rem"}
            color={"white"}
            my={"10"}
            bgGradient="linear(to-r, #750075, #e40015)"
            _hover={{background: 'linear(to-r, #750075, #e40015)', opacity: '0.9'}}
              _active={{background: 'linear(to-r, #750075, #e40015)', opacity: '0.9'}}
          >
            BASIC QUESTION
          </Button>
          <Accordion
            defaultIndex={[0]}
            allowMultiple
            w={"full"}
            color={"#143250"}
          >
            <AccordionItem
              my={"5"}
              borderTop={"0px"}
              boxShadow={"0 0 1.25rem 0 rgb(72 88 238 / 20%)"}
            >
              <h2>
                <AccordionButton
                  borderBottom={"2px"}
                  borderColor={"#00000020"}
                  padding={"1.5rem 1.25rem"}
                  fontWeight={"600"}
                  fontSize={{ base: "1rem", lg: "1.2rem" }}
                  boxShadow={"0 0 1.25rem 0 rgb(72 88 238 / 20%)"}
                >
                  <Box flex="1" textAlign="left">
                    What is the main advantage of opening an account in
                    TheFirstchoice?
                  </Box>
                  <AccordionIcon />
                </AccordionButton>
              </h2>
              <AccordionPanel pb={4} fontSize={"1rem"}>
                TheFirstchoice is providing you with an opportunity to earn
                3-times of whatever you invest. You can speed up your earning by
                recommending us to your friends and family. You can work from
                home and can have a lifetime profit.
              </AccordionPanel>
            </AccordionItem>

            <AccordionItem
              my={"5"}
              boxShadow={"0 0 1.25rem 0 rgb(72 88 238 / 20%)"}
            >
              <h2>
                <AccordionButton
                  borderBottom={"2px"}
                  borderColor={"#00000020"}
                  padding={"1.25rem 1.25rem"}
                  fontWeight={"600"}
                  fontSize={{ base: "1rem", lg: "1.2rem" }}
                  boxShadow={"0 0 1.25rem 0 rgb(72 88 238 / 20%)"}
                >
                  <Box flex="1" textAlign="left">
                    Is it free to create an Account?
                  </Box>
                  <AccordionIcon />
                </AccordionButton>
              </h2>
              <AccordionPanel pb={4} fontSize={"1rem"}>
                No, there is only $20 life time registration fee.
              </AccordionPanel>
            </AccordionItem>
          </Accordion>
        </VStack>

        {/* Got Any Questions */}

        {/* signup-section */}
        <VStack
          className="advantage-section"
          bgImage={signupBg}
          bgRepeat={"no-repeat"}
          bgSize={"cover"}
          bgPosition={"center"}
          position={"relative"}
          mb={"10"}
        >
          <Stack
            py={{ base: "16", lg: "32" }}
            px={{ base: "4", md: "16", lg: "32" }}
            direction={{ base: "column", md: "row" }}
            w={"full"}
            justifyContent={"space-between"}
            spacing={4}
            background={"linear-gradient(45deg, #2b108e, transparent)"}
          >
            <VStack alignItems={"flex-start"} spacing={{ base: 4, md: 0 }}>
              <Text
                fontSize={{ md: "1.25rem", lg: "1.5rem" }}
                fontWeight={"600"}
              >
                CREATE YOUR PERSONAL ACCOUNT
              </Text>
              {/* <h2 className="invest-subtitle">GET STARTED NOW</h2> */}
              <Heading
                className="invest-subtitle"
                fontSize={{ base: "1.9rem", md: "2.5rem" }}
              >
                GET STARTED NOW
              </Heading>

              <Text fontSize={"1.125rem"}>
                Get Started Now,Create your personal account as a first step to
                become a sucessfull investor.Are you ready to start earning with
                us?
              </Text>
            </VStack>
            <VStack justifyContent={"center"}>
              <Button className="sign_up_btn" onClick={()=> history.push('/auth/sign-up?ref=admin')} _hover={{background: 'linear(to-r, #750075, #e40015)', opacity: '0.9'}}
              _active={{background: 'linear(to-r, #750075, #e40015)', opacity: '0.9'}}>
                SIGNUP NOW <ArrowForwardIcon />
              </Button>
            </VStack>
          </Stack>
        </VStack>

        {/* signup-section */}

        {/* Contact Us */}

        <VStack
          color={"#1d193b"}
          px={{ md: "16", lg: "32" }}
          py={"20"}
          w={"full"}
          background={"white"}
        >
          <Container maxW="3xl" textAlign={"center"}>
            <Text fontSize={"1.5rem"}>Contact Us</Text>
            <h2 className="invest-subtitle">GET IN TOUCH</h2>
            <Text fontSize={"17px"}>
              Please feel free to contact us through our support center. Simply
              choose the appropriate support options to send us your questions,
              concerns and/or feedback.Our customer service team is ready to
              overcome any issues that might occur.
            </Text>
          </Container>
          <Stack
            h={"full"}
            w={"full"}
            pt={"10"}
            direction={{ base: "column", lg: "row" }}
            justifyContent={"space-between"}
          >
            <VStack flex={"1"} alignItems={{ md: 'center',lg:"flex-start"}} justifyContent={'flex-start'}>
              {/* <Image src={contactus} /> */}
            <Lottie animationData={MessageBg} loop={true} />
            </VStack>
            <VStack flex={"1"} alignItems={"center"} py={10}>
              <VStack
                w={"80%"}
                px={"0.875rem"}
                py={"2.125rem"}
                textAlign={"left"}
                borderRadius={"6px"}
                alignItems={"flex-start"}
                boxShadow={"0 0.625rem 0.938rem 0 rgb(59 55 188 / 50%)"}
              >
                <Text
                  color={"#1d193b"}
                  fontWeight={"600"}
                  fontSize={"1.5rem"}
                  textAlign={"left"}
                >
                  Send Us a Massage
                </Text>
                <FormControl pb={"5"}>
                  <Input
                    placeholder="Name *"
                    pl={"0"}
                    borderTop={"0px"}
                    borderRight={"0px"}
                    borderLeft={"0px"}
                    borderRadius={"0"}
                  />
                </FormControl>
                <FormControl pb={"5"} mb={"5"}>
                  <Input
                    placeholder="Email *"
                    pl={"0"}
                    borderTop={"0px"}
                    borderRight={"0px"}
                    borderLeft={"0px"}
                    borderRadius={"0"}
                  />
                </FormControl>
                <FormControl>
                  <Textarea
                    placeholder="Message *"
                    pl={"0"}
                    borderTop={"0px"}
                    borderRight={"0px"}
                    borderLeft={"0px"}
                    borderRadius={"0"}
                  ></Textarea>
                </FormControl>
                <Button className="contact-btn" _hover={{background: 'linear(to-r, #750075, #e40015)', opacity: '0.9'}}
              _active={{background: 'linear(to-r, #750075, #e40015)', opacity: '0.9'}}>Submit Now</Button>
              </VStack>
            </VStack>
          </Stack>
        </VStack>

        {/* Contact Us */}

        <VStack className="footer-content" px={{ base: "4", lg: "32" }}>
          <Container maxW="3xl" textAlign={"center"} pb={"5"}>
            <Text fontSize={"1.5rem"}>Subscribe to TheFirstchoice</Text>
            {/* <h2 className="invest-subtitle">TO GET EXCLUSIVE BENEFITS</h2> */}
            <Heading className="invest-subtitle" fontSize={{ base: "2.25rem" }}>
              TO GET EXCLUSIVE BENEFITS
            </Heading>
          </Container>
          <Stack
            direction={{ base: "column", lg: "row" }}
            w={"full"}
            pb={"32"}
            spacing={{ base: 10, lg: 2 }}
          >
            <Input
              type="email"
              color={"#a680e5"}
              _placeholder={{ color: "#a680e5" }}
              placeholder="Your Name"
              py={"5"}
              borderRadius={"full"}
              borderColor={"#a680e5"}
              h={"16"}
              flex={"1.3"}
              mr={"5"}
            />
            <Input
              type="email"
              color={"#a680e5"}
              _placeholder={{ color: "#a680e5" }}
              placeholder="Your Email"
              py={"5"}
              borderRadius={"full"}
              borderColor={"#a680e5"}
              h={"16"}
              flex={"1.5"}
              mr={"10"}
            />
            <Button
              className="subscribe-btn"
              width={{ base: "100%", lg: "max-content" }}
              px={"16"}
              h={"16"}
              _hover={{background: 'linear(to-r, #750075, #e40015)', opacity: '0.9'}}
              _active={{background: 'linear(to-r, #750075, #e40015)', opacity: '0.9'}}
            >
              SUBSCRIBE
            </Button>
          </Stack>
          <HStack
            pt={"5"}
            borderColor={"#a798ed"}
            borderWidth={"1px"}
            borderBottom={"0px"}
            borderRight={"0px"}
            borderLeft={"0"}
            w={"full"}
          >
            <Text as="span" fontWeight="500" ms="4px">
              COPYRIGHT © 2020
              <Link
                mx="3px"
                color={"white"}
                href="https://www.simmmple.com"
                target="_blank"
                fontWeight="700"
              >
                TheFirstchoice
              </Link>
              , All rights Reserved
            </Text>
          </HStack>
        </VStack>
      </Stack>
    </>
    //Check
    // as
  );
};

export default Index;
