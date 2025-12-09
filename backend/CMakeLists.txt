cmake_minimum_required(VERSION 3.12)
project(AnalysisModule)

# Set C++ standard
set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

# Find required packages
find_package(Python REQUIRED COMPONENTS Interpreter Development)

# Find required packages (do not hardcode any user-specific paths)
find_package(Python REQUIRED COMPONENTS Interpreter Development)

# Try to find pybind11 via config mode first; if not found, try asking Python for its CMake dir
find_package(pybind11 CONFIG QUIET)
if (NOT pybind11_FOUND)
  if (Python_EXECUTABLE)
    execute_process(
      COMMAND ${Python_EXECUTABLE} -c "import pybind11; print(pybind11.get_cmake_dir())"
      RESULT_VARIABLE _pybind11_py_result
      OUTPUT_VARIABLE pybind11_DIR
      OUTPUT_STRIP_TRAILING_WHITESPACE
      ERROR_QUIET
    )
    if (pybind11_DIR)
      list(APPEND CMAKE_PREFIX_PATH "${pybind11_DIR}")
      find_package(pybind11 CONFIG REQUIRED)
    else()
      message(FATAL_ERROR "pybind11 not found. Install pybind11 or set CMAKE_PREFIX_PATH to its cmake directory.")
    endif()
  else()
    message(FATAL_ERROR "Python executable not found; cannot locate pybind11. Install Python or set pybind11_DIR.")
  endif()
endif()

# Create Python bindings module
pybind11_add_module(analysis_module Analysis.cpp)

enable_testing()

# Add GoogleTest (submodule) and tests
add_subdirectory(googletest)
add_subdirectory(tests)