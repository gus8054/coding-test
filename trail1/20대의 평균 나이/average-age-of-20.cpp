#include <bits/stdc++.h>
using namespace std;

int main() {
    int age;
    int sumVal = 0;
    int cnt = 0;
    while(true){
        cin >> age;
        if(age < 20 || age >= 30) {
            cout << fixed;
            cout.precision(2);
            cout << static_cast<double>(sumVal) / cnt;
            break;
        }
        sumVal += age;
        cnt++;
    }
    return 0;
}