import { useState } from "react";
import { SectionList, StyleSheet, Text, TouchableOpacity, View, TextInput } from "react-native";
import FontAwesome5 from "react-native-vector-icons/FontAwesome5";

export default function ShowDetails() {
  const [Expensive, setExpensive] = useState("");
  const [Income, setIncome] = useState("");
  const [filter, setFilter] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [searchText, setSearchText] = useState("");

  // Today Expensive data section
  const TodayExpensiveData = [
    { id: 1, name: "Car", price: 50000 },
    { id: 2, name: "House", price: 1500000 },
    { id: 3, name: "Boat", price: 100000 },
    { id: 4, name: "Airplane", price: 15000000 },
  ];

  // Today Income data section
  const TodayIncomeData = [
    { id: 1, name: "Salary", amount: 50000 },
    { id: 2, name: "Investment", amount: 1000000 },
    { id: 3, name: "Dividends", amount: 50000 },
    { id: 4, name: "Royalties", amount: 100000 },
  ];

  // Yesterday Expensive data section
  const yesterdayExpensiveData = [
    { id: 1, name: "Car", price: 45000 },
    { id: 2, name: "House", price: 1400000 },
    { id: 3, name: "Boat", price: 90000 },
    { id: 4, name: "Airplane", price: 14500000 },
  ];

  // Yesterday Income data section
  const yesterdayIncomeData = [
    { id: 1, name: "Salary", amount: 45000 },
    { id: 2, name: "Investment", amount: 900000 },
    { id: 3, name: "Dividends", amount: 45000 },
    { id: 4, name: "Royalties", amount: 90000 },
  ];

  function handleExpensive() {
    setExpensive("Expensive");
    setIncome("");
  }

  function handleIncome() {
    setIncome("Income");
    setExpensive("");
  }

  // filter handlers
  function handleToday() {
    setFilter("today");
    setShowDropdown(false);
  }
  function handleYesterday() {
    setFilter("yesterday");
    setShowDropdown(false);
  }

  //
  const getData = () => {
    if (filter === "today") { 
      return Expensive === "Expensive"
        ? TodayExpensiveData 
        : Income === "Income" 
        ? TodayIncomeData
        : [];
    } else if (filter === "yesterday") {
      return Expensive === "Expensive"
        ? yesterdayExpensiveData
        : Income === "Income"
        ? yesterdayIncomeData
        : [];
    } else {
      return [];
    }
  };


  const totalIncome =
    filter === "today" 
      ? TodayIncomeData.reduce((sum, items) => sum + items.amount, 0)  // calculate total income
      : yesterdayIncomeData.reduce((sum, item) => sum + item.amount, 0);  

  const totalExpensive =
    filter === "today"
      ? TodayExpensiveData.reduce((sum, item) => sum + item.price, 0)
      : yesterdayExpensiveData.reduce((sum, item) => sum + item.price, 0);

  
  const filteredData = getData().filter((item) => // filter data based on searchText
    item.name.toLowerCase().includes(searchText.toLowerCase())  // apply searchText filter
  ); // return filtered data

  return (
    <View>
      <View style={styles.headerRow}>
        <FontAwesome5 name="long-arrow-alt-left" size={24} color="black" solid />
        <Text style={styles.headerText}>Profit & Loss</Text>

        <TouchableOpacity
          onPress={() => setShowDropdown(!showDropdown)}
          style={styles.iconButton}
        >
          <FontAwesome5 name="filter" size={22} color="black" solid />
        </TouchableOpacity>
      </View>

      {showDropdown && (
        <View style={styles.dropdown}>
          <TouchableOpacity onPress={handleToday}>
            <Text style={styles.item1}>Today</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleYesterday}>
            <Text style={styles.item1}>Yesterday</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={styles.summaryBox}>
        <View style={styles.summaryColumn}>
          <Text style={styles.summaryTitle}>Top Income</Text>
          <Text style={styles.summaryValue}>₹ {totalIncome}</Text>
          <Text style={styles.summarySub}>Sales Income</Text>
        </View>

        <View style={styles.summaryColumn}>
          <Text style={styles.summaryTitle}>Top Expensive</Text>
          <Text style={styles.summaryValue}>₹ {totalExpensive}</Text>
          <Text style={styles.summarySub}>Total Expensive</Text>
        </View>
      </View>

      <View style={styles.containerBox}>
      <View style={styles.buttonRow}>
        <TouchableOpacity
          onPress={handleExpensive}
          style={[styles.button, Expensive === "Expensive" && styles.activeButton]}
        >
          <Text
            style={[
              styles.buttonText,
              Expensive === "Expensive" && styles.activeText,
            ]}
          >
            Expensive
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={handleIncome}
          style={[styles.button, Income === "Income" && styles.activeButton]}
        >
          <Text
            style={[
              styles.buttonText,
              Income === "Income" && styles.activeText,
            ]}
          >
            Income
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.searchBox}>
        <FontAwesome5 name="search" size={18} color="#555" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search..."
          value={searchText}
          onChangeText={setSearchText}
        />
      </View>

      <SectionList
        sections={[
          {
            title: Expensive === "Expensive" ? "Expensive Items" : "Income Items",
            data: filteredData, 
          },
        ]}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.dataItem}>
            <Text style={styles.dataText}>{item.name}</Text>
            <Text style={styles.Text}>
              {item.price ? `Price: ₹${item.price}` : `Amount: ₹${item.amount}`}
            </Text>
          </View>
        )}
        renderSectionHeader={({ section: { title } }) => (
          <Text style={styles.sectionHeader}>{title}</Text>
        )}
        contentContainerStyle={styles.dataContainer}
      />
    </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 34,
    marginLeft: 13,
    marginRight: 13,
    marginBottom: 12,
  },
  headerText: {
    fontSize: 23,
    fontWeight: "700",
    marginLeft: -175,
    textAlign: "left",
  },
  iconButton: {
    padding: 4,
  },
  dropdown: {
    marginTop: 10,
    backgroundColor: "#f9f9f9",
    borderRadius: 8,
    padding: 10,
    elevation: 3,
  },
  item1: {
    paddingVertical: 8,
    fontSize: 16,
    color: "#333",
  },
  buttonRow: {
    flexDirection: "row",
    marginTop: 50,
    marginBottom: 12,
    width: "80%",
    alignSelf: "center",
    borderRadius: 8,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#007aff",
  },
  button: {
    flex: 1,
    padding: 8,
    backgroundColor: "#fff",
    alignItems: "center",
  },
  buttonText: {
    color: "#007aff",
    fontWeight: "600",
    fontSize: 16,
  },
  activeButton: {
    backgroundColor: "#007aff",
  },
  activeText: {
    color: "#fff",
  },
  sectionHeader: {
    fontSize: 20,
    fontWeight: "700",
    backgroundColor: "#f0f0f0",
    paddingVertical: 6,
    paddingHorizontal: 10,
    marginTop: 10,
    borderRadius: 5,
  },
  dataContainer: {
    padding: 20,
    marginBottom: 20,
  },
  dataItem: {
    backgroundColor: "#f9f9f9",
    padding: 12,
    borderRadius: 8,
    marginVertical: 6,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  dataText: {
    fontSize: 16,
    fontWeight: "600",
  },
  Text: {
    fontSize: 14,
    color: "#555",
    marginTop: 4,
  },
  summaryBox: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 15,
    margin: 10,
    borderRadius: 10,
    backgroundColor: "#ffffffff",
    borderWidth: 1,
    borderColor: "#000000ff",
  },
  summaryColumn: {
    flex: 1,
    alignItems: "center",
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#333",
  },
  summaryValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#007aff",
    marginVertical: 4,
  },
  summarySub: {
    fontSize: 14,
    color: "#555",
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 10,
    marginHorizontal: 15,
    marginBottom: -13,
    backgroundColor: "#fff",
  },
  searchInput: {
    flex: 1,
    padding: 8,
    fontSize: 16,
    marginLeft: 6,
  },
  containerBox: {
    marginHorizontal: 15,
    marginTop: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    backgroundColor: "#fff",
    padding: 10,
    elevation: 4, // android shadow
    shadowColor: "#000", 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    },

});
