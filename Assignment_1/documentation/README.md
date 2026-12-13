# Documentation – Assignment 1: MetroTrace Lost and Found Management System

[Full assignment report](assignment_report.md) · [Row-level changes](changes.csv)

## 1. Overview

This folder explains how MetroTrace represents lost property and how the synthetic records were checked before insertion.

## 2. Documentation Contents

### Document Design

The [schema guide](relationship_model.md) shows linked examples of a station, an item and a claim. A station can receive many items and an item can have multiple claim attempts.

### Embedding and Referencing

Colour and identifying marks are embedded in the item because they describe that object. Station and item identifiers link separate records so that claim decisions remain available for review.

### Data Dictionary

The [field dictionary](data_dictionary.md) describes field types, permitted values, date limits and missing-value rules. An item without claims has no matching claim document.

### Cleaning and Validation

The [audit](cleaning_log.md) records before-and-after counts. It explains when a value can be standardised directly and when the original source register is needed.

## 3. Purpose

The documentation allows a reviewer to trace a record from its original form to the document used in a query.

## 4. Outcome

The design preserves every claim decision while allowing the database to count each physical object once.

[Assignment overview](../README.md) | [Next stage · Running the MongoDB scripts](../queries/README.md)

**Assignment:** 1 – MetroTrace Lost and Found Management System  
**Student:** Harsh Sharma  
**Roll Number:** 075025
