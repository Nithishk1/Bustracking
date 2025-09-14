import { ChevronDownIcon, CloseIcon, SearchIcon } from "@chakra-ui/icons";
import {
  Box,
  IconButton,
  Input,
  InputGroup,
  InputLeftElement,
  InputRightElement,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Spinner,
  Text,
} from "@chakra-ui/react";
import { useEffect, useState, useCallback } from "react";
import { useBusContext } from "../context/BusContext.jsx"; // New Context for Bus Data
import { useGetBusMetadata, useGetBusSearchValues } from "src/api/bus/bus.jsx"; // API Calls
import { debounce } from "lodash"; // Import debounce from lodash

const BusSearchBox = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [busFilters, setBusFilters] = useState([]);
  const [filteredBusData, setFilteredBusData] = useState([]);
  const [selectedMetadata, setSelectedMetadata] = useState(null);
  const [selectedCondition, setSelectedCondition] = useState(null);
  const [searchValue, setSearchValue] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [isMetadataOpen, setIsMetadataOpen] = useState(false);
  const [isConditionOpen, setIsConditionOpen] = useState(false);
  const [isValueInputOpen, setIsValueInputOpen] = useState(false);

  const { fetchBuses, collegeId } = useBusContext();

  useEffect(() => {
    if (collegeId) {
      getBusFilters();
    }
  }, [collegeId]);

  const getBusFilters = async () => {
    try {
      const response = await useGetBusMetadata(collegeId);
      setBusFilters(response.data.filters);
      setFilteredBusData(response.data.filters);
    } catch (error) {
      console.error("Error fetching bus metadata:", error);
    }
  };

  const debouncedSearch = useCallback(
    debounce((value) => {
      if (value.length > 0) {
        const filtered = busFilters.filter((filter) =>
          filter.title.toLowerCase().includes(value.toLowerCase())
        );
        setFilteredBusData(filtered);
        setIsMetadataOpen(filtered.length > 0);
      } else {
        setFilteredBusData(busFilters);
        setIsMetadataOpen(false);
      }
    }, 300),
    [busFilters]
  );

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    debouncedSearch(value);
  };

  const handleMetadataChange = async (metadata) => {
    setSelectedMetadata(metadata);
    setSearchTerm(`${metadata.title}: `);
    setIsMetadataOpen(false);
    setIsConditionOpen(true);

    try {
      const response = await useGetBusSearchValues(collegeId, metadata.title);
      if (response && response.data) {
        setSearchValue(response.data);
      }
    } catch (error) {
      console.error("Error fetching bus search values:", error);
    }
  };

  const handleSearch = async () => {
    try {
      setIsSearching(true);
      setIsValueInputOpen(false);
      await fetchBuses(collegeId, searchTerm);
    } catch (error) {
      console.error("Error Searching:", error);
    } finally {
      setIsSearching(false);
    }
  };

  const handleClear = () => {
    setSearchTerm("");
    setSelectedMetadata(null);
    setSelectedCondition(null);
    setSearchValue("");
    setIsMetadataOpen(false);
    setIsConditionOpen(false);
    setIsValueInputOpen(false);
  };

  return (
    <Box textAlign="left" position="relative" mt={4}>
      <InputGroup maxWidth="900px" mx="auto">
        <InputLeftElement pointerEvents="none">
          <SearchIcon color="gray.300" />
        </InputLeftElement>
        <Input
          type="text"
          placeholder="Search for buses, routes, or stops..."
          borderRadius="full"
          borderWidth="2px"
          value={searchTerm}
          onChange={handleInputChange}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />
        <InputRightElement>
          {isSearching ? (
            <Spinner size="sm" color="gray.500" />
          ) : (
            searchTerm && (
              <IconButton
                aria-label="Clear search"
                icon={<CloseIcon />}
                onClick={handleClear}
                variant="ghost"
                borderRadius="full"
                bg="gray.100"
              />
            )
          )}
        </InputRightElement>
      </InputGroup>
    </Box>
  );
};

export default BusSearchBox;