import React, { useState, useRef, useEffect } from "react";
import {
  Flex,
  Box,
  Text,
  Avatar,
  HStack,
  Image,
  Button,
  IconButton,
  useBreakpointValue,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
} from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { IoMdNotificationsOutline } from "react-icons/io";
import { FaBusAlt } from "react-icons/fa";
import { signOut } from "../auth/cognito"; // Adjust based on your authentication
import { useAuth } from "../context/AuthContext"; // Context for user info

const Header = () => {
  const isMobile = useBreakpointValue({ base: true, md: false });
  const navigate = useNavigate();
  const { userInfo } = useAuth(); // Assuming user info contains role details
  const [userRole, setUserRole] = useState("");

  useEffect(() => {
    if (userInfo) {
      setUserRole(userInfo.role); // Example: "student", "driver", "admin"
    }
  }, [userInfo]);

  // Handle sign-out
  const handleSignout = () => {
    signOut();
    navigate("/"); // Redirect to login page
  };

  return (
    <Flex
      align="center"
      justify="space-between"
      bg="white"
      p={4}
      boxShadow="sm"
      position="fixed"
      top={0}
      left={0}
      right={0}
      zIndex={1000}
      width="100%"
    >
      {/* College Logo */}
      <Image
        src="/assets/college-logo.png"
        width="150px"
        alt="A.V.V.M Sri Pushpam College"
        cursor="pointer"
        onClick={() => navigate("/home")}
      />

      {/* Navigation Buttons (Role-Based) */}
      <HStack spacing={4}>
        {/* Live Tracking Button */}
        <Button
          leftIcon={<FaBusAlt />}
          colorScheme="blue"
          variant="solid"
          onClick={() => navigate("/bus-tracking")}
        >
          Live Tracking
        </Button>

        {/* Notifications */}
        <IconButton
          icon={<IoMdNotificationsOutline />}
          colorScheme="yellow"
          variant="ghost"
          onClick={() => navigate("/notifications")}
        />

        {/* Role-Based Menu */}
        {userRole === "student" && (
          <Button onClick={() => navigate("/my-bus")}>My Bus</Button>
        )}

        {userRole === "driver" && (
          <Button onClick={() => navigate("/assigned-route")}>My Route</Button>
        )}

        {userRole === "admin" && (
          <Button onClick={() => navigate("/manage-buses")}>
            Manage Buses
          </Button>
        )}
      </HStack>

      {/* User Profile Dropdown */}
      <Menu>
        <MenuButton>
          <Avatar
            name={userInfo?.firstname + " " + userInfo?.lastname}
            size="sm"
            cursor="pointer"
          />
        </MenuButton>
        <MenuList>
          <MenuItem onClick={() => navigate("/profile")}>Edit Profile</MenuItem>
          <MenuItem onClick={handleSignout}>Sign Out</MenuItem>
        </MenuList>
      </Menu>
    </Flex>
  );
};

export default Header;