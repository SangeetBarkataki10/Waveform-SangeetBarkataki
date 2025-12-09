cmake_minimum_required(VERSION 3.12)

# Build a static library from Analysis.cpp so tests can link against it
add_library(analysis_lib STATIC
    ${CMAKE_SOURCE_DIR}/Analysis.cpp
)

# Include directories
target_include_directories(analysis_lib PRIVATE ${CMAKE_SOURCE_DIR})
# Ensure pybind11 include directories are available (pybind11 found in parent)
if (TARGET pybind11::module)
  target_include_directories(analysis_lib PRIVATE $<TARGET_PROPERTY:pybind11::module,INTERFACE_INCLUDE_DIRECTORIES>)
endif()

# Tests
add_executable(analysis_tests gtest_tests.cpp)
target_include_directories(analysis_tests PRIVATE ${CMAKE_SOURCE_DIR})
if (TARGET pybind11::headers)
  target_link_libraries(analysis_tests PRIVATE pybind11::headers)
endif()
target_link_libraries(analysis_tests PRIVATE analysis_lib gtest_main)
if (TARGET Python::Python)
  target_link_libraries(analysis_tests PRIVATE Python::Python)
endif()

enable_testing()
add_test(NAME analysis_tests COMMAND analysis_tests)
