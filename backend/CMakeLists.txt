cmake_minimum_required(VERSION 3.12)
project(AnalysisModule)

# Set C++ standard
set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

# Specify Python from virtual environment
set(Python_EXECUTABLE "/home/ray/Desktop/final-project-sbark018-lpaqu001-nmart194-rgahl001/backend/.venv/bin/python")

# Find required packages
find_package(Python REQUIRED COMPONENTS Interpreter Development)

# Get pybind11 cmake directory
execute_process(
  COMMAND ${Python_EXECUTABLE} -c "import pybind11; print(pybind11.get_cmake_dir())"
  OUTPUT_VARIABLE pybind11_DIR
  OUTPUT_STRIP_TRAILING_WHITESPACE
)

list(APPEND CMAKE_PREFIX_PATH "${pybind11_DIR}")
find_package(pybind11 REQUIRED CONFIG)

# Create Python bindings module
pybind11_add_module(analysis_module Analysis.cpp)