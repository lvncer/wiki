---
title: "Java Basic" # gen_index
---

# Java

## Agenda

### 1. hello world

```java
public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}
```

### 2. 変数と型

#### int

```java
public class IntTest {
    public static void main(String[] args) {
        int num = 42;
        System.out.println(num);
    }
}
```

#### string

```java
public class StringTest {
    public static void main(String[] args) {
        String str = "Hello, World!";
        System.out.println(str);
    }
}
```

#### intの計算

```java
public class CalcInt {
    public static void main(String[] args) {
        int num1 = 42;
        int num2 = 7;
        int sum = num1 + num2;
        System.out.println(sum);
    }
}
```

#### String の計算

```java
public class CalcString {
    public static void main(String[] args) {
        String str1 = "Hello, ";
        String str2 = "World!";
        String str3 = str1 + str2;
        System.out.println(str3);
    }
}
```

### 3. 条件分岐

#### If

```java
public class IfTest {
    public static void main(String[] args) {
        int num = 42;
        if (num > 0) {
            System.out.println("The number is positive.");
        }
        if (num <= 0) {
            System.out.println("The number is not positive.");
        }
    }
}
```

#### If and Else

```java
public class IfElseTest {
    public static void main(String[] args) {
        int num = 42;
        if (num > 0) {
            System.out.println("The number is positive.");
        } else {
            System.out.println("The number is not positive.");
        }
    }
}
```

#### Else If

```java
public class ElseIfTest {
    public static void main(String[] args) {
        int num = 42;
        if (num > 0) {
            System.out.println("The number is positive.");
        } else if (num < 0) {
            System.out.println("The number is negative.");
        } else {
            System.out.println("The number is zero.");
        }
    }
}
```

### 4. 繰り返し処理

#### For

```java
public class ForTest {
    public static void main(String[] args) {
        int sum = 0;
        for (int i = 0; i < 5; i++) {
            sum += i;
        }
        System.out.println(sum);
    }
}
```

```java
public class ForTest2 {
    public static void main(String[] args) {
        for (int i = 0; i < 5; i++) {
            System.out.println(i);
        }
    }
}
```

### If と Forの併用

```java
public class IfAndFor {
    public static void main(String[] args) {
        int sum = 0;
        for (int i = 0; i < 5; i++) {
            if (i % 2 == 0) {
                sum += i;
            }
        }
        System.err.println("Sum of even numbers from 0 to 4:" + sum);
    }
}
```

### 5. 配列

### Array

```java
public class ArrayTest {
    public static void main(String[] args) {
        int[] arr = new int[5];
        for (int i = 0; i < 5; i++) {
            arr[i] = i;
        }
        int sum = 0;
        for (int i = 0; i < 5; i++) {
            sum += arr[i];
        }
        System.err.println("Sum of numbers from 0 to 4:" + sum);
    }
}
```
