#include <bits/stdc++.h>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    double result = static_cast<double>(a + b) / (a - b);
    cout << fixed;
    cout.precision(2);
    cout << result;
    return 0;
}